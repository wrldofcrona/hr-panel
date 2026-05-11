import { useEffect, useState } from 'react';
import { api } from '../api.js';

const initialForm = {
  title: '',
  department: '',
  requiredSkills: '',
  niceToHaveSkills: '',
  minExperienceYears: 0,
  budgetMin: 0,
  budgetMax: 0,
  level: 'middle',
  status: 'open',
  location: '',
  remoteFormat: 'hybrid',
  description: ''
};

export default function VacancyPage() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(initialForm);

  async function load() {
    setItems(await api.getVacancies());
  }

  useEffect(() => { load(); }, []);

  async function submit(e) {
    e.preventDefault();
    await api.createVacancy({
      ...form,
      requiredSkills: form.requiredSkills.split(',').map((item) => item.trim()).filter(Boolean),
      niceToHaveSkills: form.niceToHaveSkills.split(',').map((item) => item.trim()).filter(Boolean),
      minExperienceYears: Number(form.minExperienceYears),
      budgetMin: Number(form.budgetMin),
      budgetMax: Number(form.budgetMax)
    });
    setForm(initialForm);
    await load();
  }

  return (
    <div>
      <h2>Вакансии</h2>
      <div className="grid grid-2">
        <div className="card documents-list">
          {items.map((item) => (
            <div key={item._id} className="document-item">
              <div className="document-topline">
                <strong>{item.title}</strong>
                <span className="badge info">{item.level}</span>
              </div>
              <div className="muted">{item.department} · {item.status} · {item.remoteFormat}</div>
              <p>{item.description}</p>
              <div className="muted">Обязательные навыки: {item.requiredSkills.join(', ')}</div>
              <div className="muted">Желательные навыки: {(item.niceToHaveSkills || []).join(', ') || '—'}</div>
              <div className="muted">Опыт: от {item.minExperienceYears} лет · Бюджет: {item.budgetMin}–{item.budgetMax} ₽ · Локация: {item.location || '—'}</div>
            </div>
          ))}
        </div>
        <div className="card">
          <h3>Добавить вакансию</h3>
          <form className="form-grid single-column" onSubmit={submit}>
            <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Название вакансии" />
            <input value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} placeholder="Подразделение" />
            <input value={form.requiredSkills} onChange={(e) => setForm({ ...form, requiredSkills: e.target.value })} placeholder="Обязательные навыки через запятую" />
            <input value={form.niceToHaveSkills} onChange={(e) => setForm({ ...form, niceToHaveSkills: e.target.value })} placeholder="Желательные навыки через запятую" />
            <input type="number" value={form.minExperienceYears} onChange={(e) => setForm({ ...form, minExperienceYears: e.target.value })} placeholder="Минимальный опыт, лет" />
            <div className="grid grid-2">
              <input type="number" value={form.budgetMin} onChange={(e) => setForm({ ...form, budgetMin: e.target.value })} placeholder="Бюджет от" />
              <input type="number" value={form.budgetMax} onChange={(e) => setForm({ ...form, budgetMax: e.target.value })} placeholder="Бюджет до" />
            </div>
            <div className="grid grid-2">
              <select value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value })}>
                <option value="junior">junior</option>
                <option value="middle">middle</option>
                <option value="senior">senior</option>
              </select>
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                <option value="open">open</option>
                <option value="closed">closed</option>
                <option value="on_hold">on_hold</option>
              </select>
            </div>
            <div className="grid grid-2">
              <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="Локация" />
              <select value={form.remoteFormat} onChange={(e) => setForm({ ...form, remoteFormat: e.target.value })}>
                <option value="office">office</option>
                <option value="hybrid">hybrid</option>
                <option value="remote">remote</option>
              </select>
            </div>
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Описание вакансии" />
            <button className="button" type="submit">Сохранить вакансию</button>
          </form>
        </div>
      </div>
    </div>
  );
}
