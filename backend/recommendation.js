function normalizeStr(value = '') {
  return String(value || '').trim().toLowerCase();
}

function normalizeArray(values = []) {
  return Array.isArray(values)
    ? values.map((item) => normalizeStr(item)).filter(Boolean)
    : [];
}

function intersects(a, b) {
  const setB = new Set(b);
  return a.filter((item) => setB.has(item));
}

function missingFrom(source, target) {
  const setTarget = new Set(target);
  return source.filter((item) => !setTarget.has(item));
}

function levelWeight(level) {
  return { junior: 1, middle: 2, senior: 3 }[String(level || '').toLowerCase()] || 2;
}

function guessVacancyForCandidate(candidate, vacancies = []) {
  if (!vacancies.length) return null;
  const desired = normalizeStr(candidate.desiredPosition);
  return vacancies.find((item) => normalizeStr(item.title) === desired)
    || vacancies.find((item) => normalizeStr(item.title).includes(desired) || desired.includes(normalizeStr(item.title)))
    || vacancies[0];
}

export function evaluateCandidate(candidate, vacancy) {
  if (!candidate || !vacancy) {
    return {
      matchScore: 0,
      recommendation: 'manual_review',
      nextStep: 'Выбрать вакансию для оценки кандидата',
      decisionReasons: ['Для расчета рекомендации требуется кандидат и вакансия.'],
      riskFlags: ['Не выбрана вакансия для сопоставления.'],
      metrics: {}
    };
  }

  const candidateSkills = normalizeArray(candidate.skills);
  const requiredSkills = normalizeArray(vacancy.requiredSkills);
  const niceToHaveSkills = normalizeArray(vacancy.niceToHaveSkills);

  const matchedRequired = intersects(candidateSkills, requiredSkills);
  const missingRequired = missingFrom(requiredSkills, candidateSkills);
  const matchedNice = intersects(candidateSkills, niceToHaveSkills);

  const requiredRatio = requiredSkills.length ? matchedRequired.length / requiredSkills.length : 0;
  const niceRatio = niceToHaveSkills.length ? matchedNice.length / niceToHaveSkills.length : 0;

  let score = 0;
  score += Math.round(requiredRatio * 55);
  score += Math.round(niceRatio * 15);

  const candidateExp = Number(candidate.experienceYears || 0);
  const targetExp = Number(vacancy.minExperienceYears || 0);
  if (candidateExp >= targetExp + 2) score += 15;
  else if (candidateExp >= targetExp) score += 12;
  else if (candidateExp >= Math.max(0, targetExp - 1)) score += 6;
  else score += 0;

  const vacancyLevel = levelWeight(vacancy.level);
  const candidateLevel = candidateExp >= 5 ? 3 : candidateExp >= 2 ? 2 : 1;
  if (candidateLevel >= vacancyLevel) score += 8;
  else if (candidateLevel + 1 === vacancyLevel) score += 4;

  const salary = Number(candidate.salaryExpectation || 0);
  const budgetMin = Number(vacancy.budgetMin || 0);
  const budgetMax = Number(vacancy.budgetMax || 0);
  let salaryScore = 0;
  if (!salary || !budgetMax) salaryScore = 4;
  else if (salary >= budgetMin && salary <= budgetMax) salaryScore = 7;
  else if (salary <= budgetMax * 1.1) salaryScore = 3;
  score += salaryScore;

  const city = normalizeStr(candidate.city);
  const location = normalizeStr(vacancy.location);
  let locationScore = 0;
  if (!location || location === city) locationScore = 5;
  else if (String(vacancy.remoteFormat || '').toLowerCase() === 'remote') locationScore = 5;
  else if (String(vacancy.remoteFormat || '').toLowerCase() === 'hybrid') locationScore = 3;
  score += locationScore;

  if (candidate.education) score += 3;
  if (candidate.notes && candidate.notes.length > 40) score += 2;

  if (missingRequired.length >= 3) score -= 15;
  else if (missingRequired.length === 2) score -= 8;
  else if (missingRequired.length === 1) score -= 3;

  if (salary && budgetMax && salary > budgetMax * 1.2) score -= 6;
  score = Math.max(0, Math.min(100, score));

  const decisionReasons = [];
  const riskFlags = [];

  if (matchedRequired.length) {
    decisionReasons.push(`Совпадают обязательные навыки: ${matchedRequired.join(', ')}.`);
  }
  if (matchedNice.length) {
    decisionReasons.push(`Совпадают дополнительные навыки: ${matchedNice.join(', ')}.`);
  }
  if (candidateExp >= targetExp) {
    decisionReasons.push(`Опыт ${candidateExp} лет соответствует минимальному требованию вакансии (${targetExp}+ лет).`);
  }
  if (salaryScore >= 7) {
    decisionReasons.push('Зарплатные ожидания кандидата укладываются в бюджет вакансии.');
  }
  if (locationScore >= 3) {
    decisionReasons.push('Локация или формат работы не создают критичных ограничений для найма.');
  }

  if (missingRequired.length) {
    riskFlags.push(`Не хватает обязательных навыков: ${missingRequired.join(', ')}.`);
  }
  if (candidateExp < targetExp) {
    riskFlags.push(`Опыт кандидата ниже минимального требования вакансии: ${candidateExp} против ${targetExp}+ лет.`);
  }
  if (salary && budgetMax && salary > budgetMax) {
    riskFlags.push(`Ожидания по зарплате (${salary.toLocaleString('ru-RU')} ₽) выше диапазона вакансии.`);
  }
  if (!candidate.education) {
    riskFlags.push('Не заполнено поле образования, требуется дополнительная проверка.');
  }

  let recommendation = 'manual_review';
  let nextStep = 'Провести ручную оценку профиля кандидата';

  if (score >= 85 && missingRequired.length === 0) {
    recommendation = 'invite_to_interview';
    nextStep = 'Пригласить кандидата на следующий этап интервью';
  } else if (score >= 72 && missingRequired.length <= 1) {
    recommendation = 'tech_interview';
    nextStep = 'Назначить техническое или профильное интервью';
  } else if (score >= 58) {
    recommendation = 'request_more_info';
    nextStep = 'Запросить дополнительные данные и уточнить дефицит навыков';
  } else if (score >= 45) {
    recommendation = 'talent_pool';
    nextStep = 'Добавить кандидата в кадровый резерв';
  } else {
    recommendation = 'reject';
    nextStep = 'Отклонить кандидата по итогам первичного скрининга';
  }

  return {
    matchScore: score,
    recommendation,
    nextStep,
    decisionReasons,
    riskFlags,
    metrics: {
      matchedRequired: matchedRequired.length,
      totalRequired: requiredSkills.length,
      matchedNiceToHave: matchedNice.length,
      totalNiceToHave: niceToHaveSkills.length,
      experienceYears: candidateExp,
      minExperienceYears: targetExp,
      salaryExpectation: salary,
      budgetMin,
      budgetMax
    }
  };
}

export function evaluateAgainstBestVacancy(candidate, vacancies = []) {
  const vacancy = guessVacancyForCandidate(candidate, vacancies);
  const evaluation = evaluateCandidate(candidate, vacancy);
  return {
    ...evaluation,
    vacancyId: vacancy?._id || null,
    vacancyTitle: vacancy?.title || 'Не выбрано'
  };
}
