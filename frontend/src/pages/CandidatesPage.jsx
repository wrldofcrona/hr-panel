import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  desiredPosition: '',
  status: 'new',
  score: 0,
  skills: '',
  experienceYears: 0,
  education: '',
  source: 'manual',
  notes: '',
  city: '',
  salaryExpectation: 0
};

export default function CandidatesPage() {
  const [candidates, setCandidates] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [skill, setSkill] = useState('');
  const [city, setCity] = useState('');
  const [form, setForm] = useState(initialForm);

  async function load() {
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (status) params.set('status', status);
    if (skill) params.set('skill', skill);
    if (city) params.set('city', city);
    setCandidates(await api.getCandidates(params.toString()));
  }

  useEffect(() => { load(); }, []);

  const statuses = useMemo(() => ['new', 'screening', 'interview', 'offer', 'hired', 'rejected'], []);

  async function handleSubmit(e) {
    e.preventDefault();
    await api.createCandidate({
      ...form,
      skills: form.skills.split(',').map((item) => item.trim()).filter(Boolean),
      score: Number(form.score),
      experienceYears: Number(form.experienceYears),
      salaryExpectation: Number(form.salaryExpectation)
    });
    setForm(initialForm);
    await load();
  }

  return (
    <div>
      <h2>Кандидаты</h2>
      <div className="card filters">
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Поиск по ФИО, должности, навыкам" />
        <input value={skill} onChange={(e) => setSkill(e.target.value)} placeholder="Навык, например MongoDB" />
        <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="Город" />
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">Все статусы</option>
          {statuses.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
        <button className="button" onClick={load}>Применить</button>
      </div>

      <div className="table-card card mt-16">
        <table>
          <thead>
            <tr>
              <th>ФИО</th>
              <th>Позиция</th>
              <th>Город</th>
              <th>Статус</th>
              <th>Score</th>
              <th>Рекомендация</th>
              <th>Match</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {candidates.map((item) => (
              <tr key={item._id}>
                <td>
                  <strong>{item.fullName}</strong>
                  <div className="muted small-text">{item.skills.join(', ')}</div>
                </td>
                <td>{item.desiredPosition}</td>
                <td>{item.city || '—'}</td>
                <td><span className={`badge ${item.status}`}>{item.status}</span></td>
                <td>{item.score}</td>
                <td>
                  <span className={`badge decision ${item.hybridDecision?.recommendation || 'manual_review'}`}>
                    {item.hybridDecision?.recommendationLabel || '—'}
                  </span>
                </td>
                <td>{item.hybridDecision?.matchScore ?? '—'}</td>
                <td><Link className="text-link" to={`/candidates/${item._id}`}>Открыть</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card mt-16">
        <h3>Добавить кандидата</h3>
        <form className="form-grid" onSubmit={handleSubmit}>
          <input required value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} placeholder="ФИО" />
          <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email" />
          <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Телефон" />
          <input value={form.desiredPosition} onChange={(e) => setForm({ ...form, desiredPosition: e.target.value })} placeholder="Желаемая позиция" />
          <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
            {statuses.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
          <input type="number" value={form.score} onChange={(e) => setForm({ ...form, score: e.target.value })} placeholder="Score" />
          <input value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} placeholder="Навыки через запятую" />
          <input type="number" value={form.experienceYears} onChange={(e) => setForm({ ...form, experienceYears: e.target.value })} placeholder="Опыт, лет" />
          <input value={form.education} onChange={(e) => setForm({ ...form, education: e.target.value })} placeholder="Образование" />
          <input value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })} placeholder="Источник" />
          <input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="Город" />
          <input type="number" value={form.salaryExpectation} onChange={(e) => setForm({ ...form, salaryExpectation: e.target.value })} placeholder="Ожидание по зарплате" />
          <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Заметки HR" />
          <button className="button" type="submit">Сохранить</button>
        </form>
      </div>
    </div>
  );
}
