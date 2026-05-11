import { Link, Route, Routes, useLocation } from 'react-router-dom';
import DashboardPage from './pages/DashboardPage.jsx';
import CandidatesPage from './pages/CandidatesPage.jsx';
import CandidateDetailsPage from './pages/CandidateDetailsPage.jsx';
import DocumentsPage from './pages/DocumentsPage.jsx';
import AnalyticsPage from './pages/AnalyticsPage.jsx';
import ImportPage from './pages/ImportPage.jsx';
import VacancyPage from './pages/VacancyPage.jsx';

function NavLink({ to, children }) {
  const location = useLocation();
  const active = location.pathname === to || (to !== '/' && location.pathname.startsWith(to));
  return (
    <Link className={active ? 'nav-link active' : 'nav-link'} to={to}>
      {children}
    </Link>
  );
}

export default function App() {
  return (
    <div className="layout">
      <aside className="sidebar">
        <h1>HR Panel</h1>
        <p className="sidebar-subtitle">HR management workspace</p>
        <nav>
          <NavLink to="/">Панель</NavLink>
          <NavLink to="/candidates">Кандидаты</NavLink>
          <NavLink to="/documents">HR-документы</NavLink>
          <NavLink to="/vacancies">Вакансии</NavLink>
          <NavLink to="/analytics">Аналитика</NavLink>
          <NavLink to="/import">Импорт JSON</NavLink>
        </nav>
      </aside>
      <main className="content">
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/candidates" element={<CandidatesPage />} />
          <Route path="/candidates/:id" element={<CandidateDetailsPage />} />
          <Route path="/documents" element={<DocumentsPage />} />
          <Route path="/vacancies" element={<VacancyPage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="/import" element={<ImportPage />} />
        </Routes>
      </main>
    </div>
  );
}
