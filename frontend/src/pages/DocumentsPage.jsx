import { useEffect, useState } from 'react';
import { api } from '../api.js';

const initialForm = {
  title: '',
  type: 'resume',
  status: 'active',
  relatedPerson: '',
  vacancyTitle: '',
  tags: '',
  summary: '',
  content: ''
};

export default function DocumentsPage() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [type, setType] = useState('');
  const [form, setForm] = useState(initialForm);

  async function load() {
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (type) params.set('type', type);
    setItems(await api.getDocuments(params.toString()));
  }

  useEffect(() => { load(); }, []);

  async function submit(e) {
    e.preventDefault();
    await api.createDocument({
      ...form,
      tags: form.tags.split(',').map((item) => item.trim()).filter(Boolean)
    });
    setForm(initialForm);
    await load();
  }

  return (
    <div>
      <h2>HR-документы</h2>
      <p className="lead">Здесь хранятся документы, реально участвующие в кадровых решениях: резюме, листы интервью, профили вакансий, регламенты, офферы и оценочные материалы.</p>

      <div className="card filters">
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Поиск по названию, содержанию, связанному лицу" />
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">Все типы</option>
          <option value="resume">resume</option>
          <option value="interview_sheet">interview_sheet</option>
          <option value="offer">offer</option>
          <option value="policy">policy</option>
          <option value="vacancy_profile">vacancy_profile</option>
          <option value="employee_card">employee_card</option>
          <option value="evaluation">evaluation</option>
        </select>
        <button className="button" onClick={load}>Применить</button>
      </div>

      <div className="grid grid-2 mt-16">
        <div className="card documents-list">
          {items.map((item) => (
            <div key={item._id} className="document-item">
              <div className="document-topline">
                <strong>{item.title}</strong>
                <span className="badge info">{item.type}</span>
              </div>
              <div className="muted">Связано: {item.relatedPerson || item.vacancyTitle || 'Общий документ'}</div>
              <p>{item.summary}</p>
              <details>
                <summary>Показать содержимое</summary>
                <p>{item.content}</p>
              </details>
            </div>
          ))}
        </div>

        <div className="card">
          <h3>Добавить документ</h3>
          <form className="form-grid single-column" onSubmit={submit}>
            <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Название документа" />
            <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              <option value="resume">resume</option>
              <option value="interview_sheet">interview_sheet</option>
              <option value="offer">offer</option>
              <option value="policy">policy</option>
              <option value="vacancy_profile">vacancy_profile</option>
              <option value="employee_card">employee_card</option>
              <option value="evaluation">evaluation</option>
            </select>
            <input value={form.relatedPerson} onChange={(e) => setForm({ ...form, relatedPerson: e.target.value })} placeholder="Связанное лицо" />
            <input value={form.vacancyTitle} onChange={(e) => setForm({ ...form, vacancyTitle: e.target.value })} placeholder="Вакансия" />
            <input value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} placeholder="Теги через запятую" />
            <textarea value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} placeholder="Краткое описание" />
            <textarea value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} placeholder="Основное содержимое" />
            <button className="button" type="submit">Сохранить документ</button>
          </form>
        </div>
      </div>
    </div>
  );
}
