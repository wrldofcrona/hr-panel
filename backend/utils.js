const candidateStatuses = ['new', 'screening', 'interview', 'offer', 'approved', 'hired', 'rejected'];
const documentTypes = [
  'resume',
  'interview_sheet',
  'offer',
  'policy',
  'vacancy_profile',
  'employee_card',
  'evaluation'
];
const vacancyLevels = ['junior', 'middle', 'senior'];
const vacancyStatuses = ['open', 'closed', 'on_hold'];
const remoteFormats = ['office', 'hybrid', 'remote'];

function toArray(value) {
  if (Array.isArray(value)) return value.filter(Boolean).map((item) => String(item).trim()).filter(Boolean);
  if (typeof value === 'string') return value.split(',').map((item) => item.trim()).filter(Boolean);
  return [];
}

export function normalizeCandidate(candidate = {}) {
  const status = candidateStatuses.includes(candidate.status) ? candidate.status : 'new';
  return {
    fullName: String(candidate.fullName || 'Без имени').trim(),
    email: String(candidate.email || '').trim(),
    phone: String(candidate.phone || '').trim(),
    desiredPosition: String(candidate.desiredPosition || 'Не указано').trim(),
    status,
    score: Number.isFinite(Number(candidate.score)) ? Number(candidate.score) : 0,
    skills: toArray(candidate.skills),
    experienceYears: Number.isFinite(Number(candidate.experienceYears)) ? Number(candidate.experienceYears) : 0,
    education: String(candidate.education || '').trim(),
    source: String(candidate.source || 'manual').trim(),
    notes: String(candidate.notes || '').trim(),
    city: String(candidate.city || '').trim(),
    salaryExpectation: Number.isFinite(Number(candidate.salaryExpectation)) ? Number(candidate.salaryExpectation) : 0,
    createdAt: candidate.createdAt || new Date().toISOString()
  };
}

export function normalizeDocument(document = {}) {
  const type = documentTypes.includes(document.type) ? document.type : 'resume';
  return {
    title: String(document.title || 'Без названия').trim(),
    type,
    status: String(document.status || 'active').trim(),
    relatedPerson: String(document.relatedPerson || '').trim(),
    vacancyTitle: String(document.vacancyTitle || '').trim(),
    tags: toArray(document.tags),
    summary: String(document.summary || '').trim(),
    content: String(document.content || '').trim(),
    fileName: String(document.fileName || '').trim(),
    importedFrom: String(document.importedFrom || 'manual').trim(),
    createdAt: document.createdAt || new Date().toISOString()
  };
}

export function normalizeVacancy(vacancy = {}) {
  const level = vacancyLevels.includes(vacancy.level) ? vacancy.level : 'middle';
  const status = vacancyStatuses.includes(vacancy.status) ? vacancy.status : 'open';
  const remoteFormat = remoteFormats.includes(vacancy.remoteFormat) ? vacancy.remoteFormat : 'hybrid';
  return {
    title: String(vacancy.title || 'Без названия').trim(),
    department: String(vacancy.department || 'Не указано').trim(),
    requiredSkills: toArray(vacancy.requiredSkills),
    niceToHaveSkills: toArray(vacancy.niceToHaveSkills),
    minExperienceYears: Number.isFinite(Number(vacancy.minExperienceYears)) ? Number(vacancy.minExperienceYears) : 0,
    budgetMin: Number.isFinite(Number(vacancy.budgetMin)) ? Number(vacancy.budgetMin) : 0,
    budgetMax: Number.isFinite(Number(vacancy.budgetMax)) ? Number(vacancy.budgetMax) : 0,
    level,
    status,
    description: String(vacancy.description || '').trim(),
    location: String(vacancy.location || '').trim(),
    remoteFormat,
    createdAt: vacancy.createdAt || new Date().toISOString()
  };
}

export function toObjectIdOrNull(value, ObjectIdClass) {
  if (!value || !ObjectIdClass?.isValid?.(value)) return null;
  return new ObjectIdClass(value);
}

export function escapeRegex(value = '') {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
