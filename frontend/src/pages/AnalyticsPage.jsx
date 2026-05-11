import { useEffect, useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend
} from 'recharts';
import { api } from '../api.js';

const palette = ['#1570ef', '#36b37e', '#f79009', '#875bf7', '#e31b54', '#344054', '#17b26a'];

function ChartCard({ title, children }) {
  return (
    <div className="card chart-card">
      <h3>{title}</h3>
      <div className="chart-wrap">{children}</div>
    </div>
  );
}

export default function AnalyticsPage() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.getAnalytics().then(setData).catch(() => setData(null));
  }, []);

  if (!data) return <div>Загрузка...</div>;

  return (
    <div>
      <h2>Аналитика</h2>
      <p className="lead">
        Сводные показатели по воронке подбора, рекомендациям, matchScore и структуре HR-документов.
      </p>

      <div className="grid grid-4">
        <div className="card"><h3>{data.counters.candidateCount}</h3><p>кандидатов в системе</p></div>
        <div className="card"><h3>{data.counters.documentCount}</h3><p>HR-документов</p></div>
        <div className="card"><h3>{data.counters.vacancyCount}</h3><p>вакансий</p></div>
        <div className="card"><h3>{data.avgMatchScore}</h3><p>средний matchScore</p></div>
      </div>

      <div className="grid grid-2 mt-16">
        <ChartCard title="Статусы кандидатов">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.statusStats}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="_id" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="count" fill="#1570ef" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Рекомендации системы">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={data.recommendationStats} dataKey="count" nameKey="label" cx="50%" cy="50%" outerRadius={95} label>
                {data.recommendationStats.map((entry, index) => <Cell key={entry._id} fill={palette[index % palette.length]} />)}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="grid grid-2 mt-16">
        <ChartCard title="Распределение matchScore">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data.scoreBucketStats}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="_id" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Line type="monotone" dataKey="count" stroke="#875bf7" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Типы HR-документов">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.documentTypeStats} layout="vertical" margin={{ left: 24 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" allowDecimals={false} />
              <YAxis type="category" dataKey="_id" width={110} />
              <Tooltip />
              <Bar dataKey="count" fill="#36b37e" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="grid grid-2 mt-16">
        <ChartCard title="Топ навыков">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.skillsStats}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="_id" angle={-20} textAnchor="end" interval={0} height={80} />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="count" fill="#f79009" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Соответствие вакансиям">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.vacancyFitStats} layout="vertical" margin={{ left: 30 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" allowDecimals={false} />
              <YAxis type="category" dataKey="_id" width={140} />
              <Tooltip />
              <Bar dataKey="count" fill="#e31b54" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="card mt-16">
        <h3>Лучшие кандидаты по гибридной оценке</h3>
        <table>
          <thead>
            <tr>
              <th>Кандидат</th>
              <th>Вакансия</th>
              <th>matchScore</th>
              <th>Рекомендация</th>
            </tr>
          </thead>
          <tbody>
            {data.topCandidates.map((item) => (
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
