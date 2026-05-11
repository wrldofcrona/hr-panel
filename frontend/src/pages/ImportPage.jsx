import { useState } from 'react';
import { api } from '../api.js';

export default function ImportPage() {
  const [text, setText] = useState('');
  const [fileName, setFileName] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleImport() {
    setError('');
    setMessage('');
    setLoading(true);
    try {
      const parsed = JSON.parse(text);
      const result = await api.importJson(parsed);
      setMessage(`Импорт завершен: кандидаты ${result.inserted.candidates}, документы ${result.inserted.documents}, вакансии ${result.inserted.vacancies}`);
    } catch (e) {
      setError(`Ошибка импорта: ${e.message}`);
    } finally {
      setLoading(false);
    }
  }

  function handleFile(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => setText(String(reader.result || ''));
    reader.readAsText(file, 'utf-8');
  }

  return (
    <div>
      <h2>Импорт данных в MongoDB</h2>
      <p className="lead">
        Загрузите JSON-файл с ключами <code>candidates</code>, <code>documents</code> и <code>vacancies</code>.
      
      </p>
      <div className="card">
        <div className="actions">
          <input type="file" accept="application/json,.json" onChange={handleFile} />
          <span className="muted">{fileName || 'Файл не выбран'}</span>
        </div>
        <textarea className="import-textarea" value={text} onChange={(e) => setText(e.target.value)} placeholder='Вставьте JSON вида { "candidates": [...], "documents": [...], "vacancies": [...] }' />
        <div className="actions">
          <button className="button" onClick={handleImport} disabled={loading}>{loading ? 'Импорт...' : 'Импортировать в MongoDB'}</button>
        </div>
        {message ? <div className="success-box">{message}</div> : null}
        {error ? <div className="error-box">{error}</div> : null}
      </div>
      
    </div>
  );
}
