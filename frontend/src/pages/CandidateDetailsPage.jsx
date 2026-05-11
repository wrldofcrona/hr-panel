import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../api.js';

const recommendationDescriptions = {
  invite_to_interview: 'Рекомендуется перевести кандидата на следующий этап интервью.',
  tech_interview: 'Кандидат подходит для профильной оценки, но требуется углубленная проверка.',
  request_more_info: 'Нужно уточнить данные по ключевым навыкам, опыту или зарплатным ожиданиям.',
  talent_pool: 'Кандидата разумно сохранить в кадровом резерве на будущие вакансии.',
  reject: 'Текущий профиль слабо соответствует требованиям вакансии.',
  manual_review: 'Система не может дать корректную рекомендацию без уточнения данных.'
};

export default function CandidateDetailsPage() {
  const { id } = useParams();
  const [candidate, setCandidate] = useState(null);
  const [vacancies, setVacancies] = useState([]);
  const [selectedVacancyId, setSelectedVacancyId] = useState('');
  const [recommendation, setRecommendation] = useState(null);
  const [status, setStatus] = useState('');
  const [score, setScore] = useState(0);
  const [notes, setNotes] = useState('');
  const [city, setCity] = useState('');
  const [salaryExpectation, setSalaryExpectation] = useState(0);
  const [skills, setSkills] = useState('');
  const [experienceYears, setExperienceYears] = useState(0);
  const [education, setEducation] = useState('');

  async function load() {
    const [candidateData, vacanciesData] = await Promise.all([api.getCandidate(id), api.getVacancies()]);
    setCandidate(candidateData);
    setVacancies(vacanciesData);
    setStatus(candidateData.status);
    setScore(candidateData.score);
    setNotes(candidateData.notes || '');
    setCity(candidateData.city || '');
    setSalaryExpectation(candidateData.salaryExpectation || 0);
    setSkills((candidateData.skills || []).join(', '));
    setExperienceYears(candidateData.experienceYears || 0);
    setEducation(candidateData.education || '');

    const preferredVacancy = vacanciesData.find((item) => item.title === candidateData.desiredPosition);
    const vacancyId = preferredVacancy?._id || vacanciesData[0]?._id || '';
    setSelectedVacancyId(String(vacancyId || ''));
    if (vacancyId) {
      const rec = await api.getCandidateRecommendation(id, String(vacancyId));
      setRecommendation(rec);
    }
  }

  useEffect(() => { load(); }, [id]);

  async function save() {
    await api.updateCandidate(id, {
      status,
      score,
      notes,
      city,
      salaryExpectation,
      skills,
      experienceYears,
      education
    });
    await load();
  }

  async function refreshRecommendation(vacancyId = selectedVacancyId) {
    if (!vacancyId) return;
    const rec = await api.getCandidateRecommendation(id, vacancyId);
    setRecommendation(rec);
  }

  if (!candidate) return <div>Загрузка...</div>;

  return (
    <div>
      <h2>{candidate.fullName}</h2>
      <div className="grid grid-2">
        <div className="card">
          <p><strong>Желаемая позиция:</strong> {candidate.desiredPosition}</p>
          <p><strong>Email:</strong> {candidate.email || '—'}</p>
          <p><strong>Телефон:</strong> {candidate.phone || '—'}</p>
          <p><strong>Источник:</strong> {candidate.source || '—'}</p>
          <p><strong>Исходный score:</strong> {candidate.score}</p>
          <p><strong>Навыки:</strong> {(candidate.skills || []).join(', ') || '—'}</p>
        </div>

        <div className="card">
          <h3>Гибридная рекомендация</h3>
          <div className="actions mb-12">
            <select value={selectedVacancyId} onChange={(e) => { setSelectedVacancyId(e.target.value); refreshRecommendation(e.target.value); }}>
              {vacancies.map((item) => (
                <option key={item._id} value={item._id}>{item.title} · {item.department}</option>
              ))}
            </select>
            <button className="button" onClick={() => refreshRecommendation()}>Пересчитать</button>
          </div>

          {recommendation ? (
            <>
              <div className="recommendation-headline">
                <div>
                  <div className="muted small-text">Вакансия</div>
                  <strong>{recommendation.vacancyTitle}</strong>
                </div>
                <div className="score-circle">{recommendation.matchScore}</div>
              </div>
              <p>
                <span className={`badge decision ${recommendation.recommendation}`}>{recommendation.recommendationLabel}</span>
              </p>
              <p>{recommendationDescriptions[recommendation.recommendation]}</p>
              <p><strong>Следующий шаг:</strong> {recommendation.nextStep}</p>

              <div className="grid grid-2 mt-16">
                <div>
                  <h4>Причины решения</h4>
                  <ul className="clean-list compact">
                    {(recommendation.decisionReasons || []).map((reason, index) => <li key={index}>{reason}</li>)}
                  </ul>
                </div>
                <div>
                  <h4>Факторы риска</h4>
                  <ul className="clean-list compact">
                    {(recommendation.riskFlags || []).map((flag, index) => <li key={index}>{flag}</li>)}
                  </ul>
                </div>
              </div>

              <div className="metrics-grid mt-16">
                <div className="metric-item">Обязательные навыки: {recommendation.metrics?.matchedRequired}/{recommendation.metrics?.totalRequired}</div>
                <div className="metric-item">Доп. навыки: {recommendation.metrics?.matchedNiceToHave}/{recommendation.metrics?.totalNiceToHave}</div>
                <div className="metric-item">Опыт: {recommendation.metrics?.experienceYears} лет</div>
                <div className="metric-item">Бюджет: {recommendation.metrics?.budgetMin}–{recommendation.metrics?.budgetMax} ₽</div>
              </div>
            </>
          ) : <div className="muted">Нет данных для расчета.</div>}
        </div>
      </div>

      <div className="card mt-16">
        <h3>Редактирование карточки кандидата</h3>
        <div className="form-grid">
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="new">new</option>
            <option value="screening">screening</option>
            <option value="interview">interview</option>
            <option value="offer">offer</option>
            <option value="hired">hired</option>
            <option value="rejected">rejected</option>
          </select>
          <input type="number" value={score} onChange={(e) => setScore(Number(e.target.value))} placeholder="Score" />
          <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="Город" />
          <input type="number" value={salaryExpectation} onChange={(e) => setSalaryExpectation(Number(e.target.value))} placeholder="Ожидание по зарплате" />
          <input value={skills} onChange={(e) => setSkills(e.target.value)} placeholder="Навыки через запятую" />
          <input type="number" value={experienceYears} onChange={(e) => setExperienceYears(Number(e.target.value))} placeholder="Опыт, лет" />
          <input value={education} onChange={(e) => setEducation(e.target.value)} placeholder="Образование" />
          <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Заметки HR" />
        </div>
        <div className="actions mt-16">
          <button className="button" onClick={save}>Сохранить изменения</button>
        </div>
      </div>
    </div>
  );
}
