import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import api from '../api/axios';

function Dashboard() {
  const [sessions, setSessions] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchSessions();
  }, []);

  const fetchSessions = async () => {
    try {
      const res = await api.get('/sessions');
      setSessions(res.data);
    } catch (err) {
      setError('Could not load sessions');
    }
  };

  // Turn raw session data into something the chart can read
  const chartData = sessions
    .filter((s) => s.endTime) // only completed sessions
    .map((s) => {
      const studySeconds = (new Date(s.endTime) - new Date(s.startTime)) / 1000;
      return {
        date: new Date(s.startTime).toLocaleDateString(),
        studyMinutes: Math.round((studySeconds - s.distractionSeconds) / 60),
        distractionMinutes: Math.round(s.distractionSeconds / 60),
      };
    })
    .reverse(); // oldest to newest, left to right on chart

  return (
    <div>
      <h2>Study Dashboard</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <BarChart data={chartData}>
            <XAxis dataKey="date" />
            <YAxis label={{ value: 'Minutes', angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Legend />
            <Bar dataKey="studyMinutes" fill="#4CAF50" name="Focused" />
            <Bar dataKey="distractionMinutes" fill="#F44336" name="Distracted" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <h3>Session History</h3>
      <ul>
        {sessions.map((s) => (
          <li key={s._id}>
            {new Date(s.startTime).toLocaleString()} —{' '}
            {s.endTime
              ? `${Math.round((new Date(s.endTime) - new Date(s.startTime)) / 60000)} min total, ${s.distractionSeconds}s on Instagram`
              : 'In progress'}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;