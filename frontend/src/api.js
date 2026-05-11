const API_BASE = '/api';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  });

  const contentType = response.headers.get('content-type') || '';
  const payload = contentType.includes('application/json') ? await response.json() : await response.text();

  if (!response.ok) {
    const message = typeof payload === 'string' ? payload : payload?.details || payload?.message || 'Request failed';
    throw new Error(message);
  }

  return payload;
}

export const api = {
  health: () => request('/health'),
  getCandidates: (params = '') => request(`/candidates${params ? `?${params}` : ''}`),
  getCandidate: (id) => request(`/candidates/${id}`),
  getCandidateRecommendation: (id, vacancyId = '') => request(`/candidates/${id}/recommendation${vacancyId ? `?vacancyId=${vacancyId}` : ''}`),
  createCandidate: (payload) => request('/candidates', { method: 'POST', body: JSON.stringify(payload) }),
  updateCandidate: (id, payload) => request(`/candidates/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }),
  getDocuments: (params = '') => request(`/documents${params ? `?${params}` : ''}`),
  createDocument: (payload) => request('/documents', { method: 'POST', body: JSON.stringify(payload) }),
  getVacancies: () => request('/vacancies'),
  createVacancy: (payload) => request('/vacancies', { method: 'POST', body: JSON.stringify(payload) }),
  getAnalytics: () => request('/analytics/summary'),
  importJson: (payload) => request('/import/json', { method: 'POST', body: JSON.stringify(payload) })
};
