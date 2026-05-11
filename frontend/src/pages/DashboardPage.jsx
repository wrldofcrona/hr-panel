import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';
import StatCard from '../components/StatCard.jsx';
import StatusBanner from '../components/StatusBanner.jsx';

export default function DashboardPage() {
  const [health, setHealth] = useState(null);
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    api.health().then(setHealth).catch(() => setHealth(null));
    api.getAnalytics().then(setAnalytics).catch(() => setAnalytics(null));
  }, []);

  return (
    <div>
      <h2>Панель управления</h2>
      <p className="lead">Краткая сводка по кандидатам, вакансиям и HR-документам.</p>

      <StatusBanner health={health} />

      <div className="grid grid-4 mt-16">
        <StatCard title="Кандидаты" value={health?.counts?.candidates ?? '...'} description="активные карточки" />
        <StatCard title="HR-документы" value={health?.counts?.documents ?? '...'} description="резюме, оценки, офферы" />
        <StatCard title="Вакансии" value={health?.counts?.vacancies ?? '...'} description="открытые и архивные позиции" />
        <StatCard title="Средний matchScore" value={analytics?.avgMatchScore ?? '...'} description="по текущей базе" />
      </div>

      <div className="card mt-16">
        <h3>Разделы</h3>
        <div className="actions mt-16">
          <Link className="button" to="/candidates">Кандидаты</Link>
          <Link className="button secondary" to="/vacancies">Вакансии</Link>
          <Link className="button secondary" to="/documents">Документы</Link>
          <Link className="button secondary" to="/analytics">Аналитика</Link>
          <Link className="button secondary" to="/import">Импорт</Link>
        </div>
      </div>

      <div className="card mt-16">
        <h3>Кандидаты с высоким соответствием</h3>
        <table>
          <thead>
            <tr>
              <th>Кандидат</th>
              <th>Вакансия</th>
              <th>Match</th>
              <th>Рекомендация</th>
            </tr>
          </thead>
          <tbody>
            {(analytics?.topCandidates || []).slice(0, 5).map((item) => (
              <tr key={item._id}>
                <td>{item.fullName}</td>
                <td>{item.vacancyTitle}</td>
                <td>{item.matchScore}</td>
                <td>{item.recommendation}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
