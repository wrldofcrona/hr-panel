export default function StatCard({ title, value, description }) {
  return (
    <div className="card stat-card">
      <div className="stat-title">{title}</div>
      <div className="stat-value">{value}</div>
      <div className="muted">{description}</div>
    </div>
  );
}
