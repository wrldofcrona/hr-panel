export default function StatusBanner({ health }) {
  if (!health) return null;

  return (
    <div className="card status-banner">
      <div>
        <strong>Статус API:</strong> {health.status === 'ok' ? 'подключено' : 'неизвестно'}
      </div>
      <div className="muted">
        Кандидаты: {health.counts?.candidates ?? 0} · Документы: {health.counts?.documents ?? 0} · Вакансии: {health.counts?.vacancies ?? 0}
      </div>
    </div>
  );
}
