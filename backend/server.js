import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import morgan from 'morgan';
import { ObjectId } from 'mongodb';
import { getDb } from './db.js';
import { escapeRegex, normalizeCandidate, normalizeDocument, normalizeVacancy, toObjectIdOrNull } from './utils.js';
import { evaluateAgainstBestVacancy, evaluateCandidate } from './recommendation.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: '20mb' }));
app.use(morgan('dev'));

const allowedDocumentTypes = ['resume', 'interview_sheet', 'offer', 'policy', 'vacancy_profile', 'employee_card', 'evaluation'];

function serializeRecommendation(item) {
  return {
    ...item,
    recommendationLabel: {
      invite_to_interview: 'Пригласить на интервью',
      tech_interview: 'Назначить профильное интервью',
      request_more_info: 'Запросить дополнительные данные',
      talent_pool: 'Добавить в кадровый резерв',
      reject: 'Отклонить',
      manual_review: 'Ручная проверка'
    }[item.recommendation] || item.recommendation
  };
}

app.get('/api/health', async (_req, res, next) => {
  try {
    const db = await getDb();
    const counts = await Promise.all([
      db.collection('candidates').countDocuments(),
      db.collection('hr_documents').countDocuments(),
      db.collection('vacancies').countDocuments()
    ]);

    res.json({
      status: 'ok',
      message: 'HR DSS API is running',
      counts: { candidates: counts[0], documents: counts[1], vacancies: counts[2] }
    });
  } catch (error) {
    next(error);
  }
});

app.get('/api/candidates', async (req, res, next) => {
  try {
    const db = await getDb();
    const { search = '', status = '', skill = '', city = '' } = req.query;
    const query = {};

    if (status) query.status = status;
    if (city) query.city = { $regex: escapeRegex(city), $options: 'i' };
    if (skill) query.skills = { $regex: escapeRegex(skill), $options: 'i' };
    if (search) {
      query.$or = [
        { fullName: { $regex: escapeRegex(search), $options: 'i' } },
        { desiredPosition: { $regex: escapeRegex(search), $options: 'i' } },
        { skills: { $regex: escapeRegex(search), $options: 'i' } },
        { notes: { $regex: escapeRegex(search), $options: 'i' } }
      ];
    }

    const candidates = await db.collection('candidates').find(query).sort({ score: -1, createdAt: -1 }).toArray();
    const vacancies = await db.collection('vacancies').find({}).toArray();
    const items = candidates.map((candidate) => ({
      ...candidate,
      hybridDecision: serializeRecommendation(evaluateAgainstBestVacancy(candidate, vacancies))
    }));
    res.json(items);
  } catch (error) {
    next(error);
  }
});

app.get('/api/candidates/:id', async (req, res, next) => {
  try {
    const id = toObjectIdOrNull(req.params.id, ObjectId);
    if (!id) return res.status(400).json({ message: 'Некорректный идентификатор кандидата.' });
    const db = await getDb();
    const item = await db.collection('candidates').findOne({ _id: id });
    if (!item) return res.status(404).json({ message: 'Кандидат не найден.' });
    res.json(item);
  } catch (error) {
    next(error);
  }
});

app.get('/api/candidates/:id/recommendation', async (req, res, next) => {
  try {
    const id = toObjectIdOrNull(req.params.id, ObjectId);
    if (!id) return res.status(400).json({ message: 'Некорректный идентификатор кандидата.' });
    const db = await getDb();
    const candidate = await db.collection('candidates').findOne({ _id: id });
    if (!candidate) return res.status(404).json({ message: 'Кандидат не найден.' });

    const vacancies = await db.collection('vacancies').find({}).toArray();
    let vacancy = null;
    if (req.query.vacancyId) {
      const vacancyId = toObjectIdOrNull(req.query.vacancyId, ObjectId);
      if (!vacancyId) return res.status(400).json({ message: 'Некорректный идентификатор вакансии.' });
      vacancy = vacancies.find((item) => String(item._id) === String(vacancyId));
      if (!vacancy) return res.status(404).json({ message: 'Вакансия не найдена.' });
    }

    const evaluation = vacancy ? evaluateCandidate(candidate, vacancy) : evaluateAgainstBestVacancy(candidate, vacancies);
    res.json(serializeRecommendation({
      candidateId: String(candidate._id),
      candidateName: candidate.fullName,
      vacancyId: vacancy?._id || evaluation.vacancyId || null,
      vacancyTitle: vacancy?.title || evaluation.vacancyTitle,
      ...evaluation
    }));
  } catch (error) {
    next(error);
  }
});



app.post('/api/candidates', async (req, res, next) => {
  try {
    const db = await getDb();
    const candidate = normalizeCandidate(req.body);
    const result = await db.collection('candidates').insertOne(candidate);
    res.status(201).json({ ...candidate, _id: result.insertedId });
  } catch (error) {
    next(error);
  }
});

app.patch('/api/candidates/:id', async (req, res, next) => {
  try {
    const id = toObjectIdOrNull(req.params.id, ObjectId);
    if (!id) return res.status(400).json({ message: 'Некорректный идентификатор кандидата.' });
    const db = await getDb();
    const update = {};
    const fields = ['status', 'score', 'notes', 'desiredPosition', 'city', 'salaryExpectation', 'skills', 'experienceYears', 'education'];
    for (const field of fields) {
      if (req.body[field] !== undefined) {
        if (['score', 'salaryExpectation', 'experienceYears'].includes(field)) update[field] = Number(req.body[field]);
        else if (field === 'skills') update[field] = Array.isArray(req.body[field]) ? req.body[field] : String(req.body[field]).split(',').map((item) => item.trim()).filter(Boolean);
        else update[field] = req.body[field];
      }
    }

    await db.collection('candidates').updateOne({ _id: id }, { $set: update });
    const item = await db.collection('candidates').findOne({ _id: id });
    res.json(item);
  } catch (error) {
    next(error);
  }
});

app.get('/api/documents', async (req, res, next) => {
  try {
    const db = await getDb();
    const { search = '', type = '' } = req.query;
    const query = {};
    if (type) query.type = type;
    if (search) {
      query.$or = [
        { title: { $regex: escapeRegex(search), $options: 'i' } },
        { summary: { $regex: escapeRegex(search), $options: 'i' } },
        { content: { $regex: escapeRegex(search), $options: 'i' } },
        { relatedPerson: { $regex: escapeRegex(search), $options: 'i' } },
        { vacancyTitle: { $regex: escapeRegex(search), $options: 'i' } }
      ];
    }
    const items = await db.collection('hr_documents').find(query).sort({ createdAt: -1 }).toArray();
    res.json(items);
  } catch (error) {
    next(error);
  }
});

app.post('/api/documents', async (req, res, next) => {
  try {
    const db = await getDb();
    const document = normalizeDocument(req.body);
    if (!allowedDocumentTypes.includes(document.type)) {
      return res.status(400).json({ message: 'Недопустимый тип документа.' });
    }
    const result = await db.collection('hr_documents').insertOne(document);
    res.status(201).json({ ...document, _id: result.insertedId });
  } catch (error) {
    next(error);
  }
});

app.get('/api/vacancies', async (_req, res, next) => {
  try {
    const db = await getDb();
    const items = await db.collection('vacancies').find({}).sort({ createdAt: -1 }).toArray();
    res.json(items);
  } catch (error) {
    next(error);
  }
});

app.post('/api/vacancies', async (req, res, next) => {
  try {
    const db = await getDb();
    const vacancy = normalizeVacancy(req.body);
    const result = await db.collection('vacancies').insertOne(vacancy);
    res.status(201).json({ ...vacancy, _id: result.insertedId });
  } catch (error) {
    next(error);
  }
});

app.get('/api/analytics/summary', async (_req, res, next) => {
  try {
    const db = await getDb();
    const [candidateCount, documentCount, vacancyCount, candidates, vacancies] = await Promise.all([
      db.collection('candidates').countDocuments(),
      db.collection('hr_documents').countDocuments(),
      db.collection('vacancies').countDocuments(),
      db.collection('candidates').find({}).toArray(),
      db.collection('vacancies').find({}).toArray()
    ]);

    const [statusStats, skillsStats, documentTypeStats, cityStats] = await Promise.all([
      db.collection('candidates').aggregate([
        { $group: { _id: '$status', count: { $sum: 1 }, avgScore: { $avg: '$score' } } },
        { $sort: { count: -1 } }
      ]).toArray(),
      db.collection('candidates').aggregate([
        { $unwind: '$skills' },
        { $group: { _id: '$skills', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 12 }
      ]).toArray(),
      db.collection('hr_documents').aggregate([
        { $group: { _id: '$type', count: { $sum: 1 } } },
        { $sort: { count: -1 } }
      ]).toArray(),
      db.collection('candidates').aggregate([
        { $match: { city: { $ne: '' } } },
        { $group: { _id: '$city', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 8 }
      ]).toArray()
    ]);

    const evaluated = candidates.map((candidate) => ({ candidate, evaluation: evaluateAgainstBestVacancy(candidate, vacancies) }));
    const recommendationMap = new Map();
    const scoreBucketsMap = new Map();
    const vacancyFitMap = new Map();
    let sumMatch = 0;

    for (const { candidate, evaluation } of evaluated) {
      sumMatch += evaluation.matchScore;
      recommendationMap.set(evaluation.recommendation, (recommendationMap.get(evaluation.recommendation) || 0) + 1);
      const bucket = evaluation.matchScore >= 85 ? '85-100' : evaluation.matchScore >= 70 ? '70-84' : evaluation.matchScore >= 55 ? '55-69' : evaluation.matchScore >= 40 ? '40-54' : '0-39';
      scoreBucketsMap.set(bucket, (scoreBucketsMap.get(bucket) || 0) + 1);
      const vacancyTitle = evaluation.vacancyTitle || candidate.desiredPosition || 'Не выбрано';
      vacancyFitMap.set(vacancyTitle, (vacancyFitMap.get(vacancyTitle) || 0) + 1);
    }

    const recommendationStats = Array.from(recommendationMap.entries()).map(([key, value]) => ({
      _id: key,
      label: serializeRecommendation({ recommendation: key }).recommendationLabel,
      count: value
    })).sort((a, b) => b.count - a.count);

    const scoreBuckets = ['0-39', '40-54', '55-69', '70-84', '85-100'].map((bucket) => ({
      _id: bucket,
      count: scoreBucketsMap.get(bucket) || 0
    }));

    const vacancyFitStats = Array.from(vacancyFitMap.entries()).map(([name, count]) => ({ _id: name, count })).sort((a, b) => b.count - a.count).slice(0, 8);
    const topCandidates = evaluated
      .sort((a, b) => b.evaluation.matchScore - a.evaluation.matchScore)
      .slice(0, 7)
      .map(({ candidate, evaluation }) => ({
        _id: candidate._id,
        fullName: candidate.fullName,
        desiredPosition: candidate.desiredPosition,
        score: candidate.score,
        status: candidate.status,
        matchScore: evaluation.matchScore,
        recommendation: serializeRecommendation(evaluation).recommendationLabel,
        vacancyTitle: evaluation.vacancyTitle
      }));

    res.json({
      counters: { candidateCount, documentCount, vacancyCount },
      statusStats,
      skillsStats,
      documentTypeStats,
      cityStats,
      recommendationStats,
      scoreBucketStats: scoreBuckets,
      vacancyFitStats,
      avgMatchScore: candidateCount ? Math.round(sumMatch / candidateCount) : 0,
      topCandidates,
      explanation: 'Гибридная модель сопоставляет профиль кандидата с требованиями вакансии: обязательные навыки, дополнительные навыки, опыт, бюджет, формат работы и факторы риска.'
    });
  } catch (error) {
    next(error);
  }
});

app.post('/api/import/json', async (req, res, next) => {
  try {
    const db = await getDb();
    const payload = req.body;

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      return res.status(400).json({ message: 'Тело запроса должно содержать JSON-объект с ключами candidates, documents, vacancies.' });
    }

    const candidates = Array.isArray(payload.candidates)
      ? payload.candidates.map((item) => normalizeCandidate({ ...item, source: item.source || 'json_import' }))
      : [];
    const documents = Array.isArray(payload.documents)
      ? payload.documents.map((item) => normalizeDocument({ ...item, importedFrom: item.importedFrom || 'json_import' }))
          .filter((doc) => allowedDocumentTypes.includes(doc.type))
      : [];
    const vacancies = Array.isArray(payload.vacancies)
      ? payload.vacancies.map(normalizeVacancy)
      : [];

    if (!candidates.length && !documents.length && !vacancies.length) {
      return res.status(400).json({ message: 'В файле нет данных для импорта.' });
    }

    const result = { inserted: { candidates: 0, documents: 0, vacancies: 0 } };

    if (candidates.length) {
      const insertResult = await db.collection('candidates').insertMany(candidates);
      result.inserted.candidates = insertResult.insertedCount;
    }
    if (documents.length) {
      const insertResult = await db.collection('hr_documents').insertMany(documents);
      result.inserted.documents = insertResult.insertedCount;
    }
    if (vacancies.length) {
      const insertResult = await db.collection('vacancies').insertMany(vacancies);
      result.inserted.vacancies = insertResult.insertedCount;
    }

    res.status(201).json({ message: 'Импорт завершен', ...result });
  } catch (error) {
    next(error);
  }
});

app.use((error, _req, res, _next) => {
  console.error('API error:', error);
  res.status(500).json({ message: 'Внутренняя ошибка сервера.', details: error?.message || 'Unknown server error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
