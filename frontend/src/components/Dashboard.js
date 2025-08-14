import React, { useEffect, useState } from 'react';
import CompanyProgress from './CompanyProgress';
import StreakCalendar from './StreakCalendar';
import { getCompanyProgress, getDailyTasks, getStreakData, syncGitHub } from '../services/api';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const [companyStats, setCompanyStats] = useState([]);
  const [streak, setStreak] = useState([]);
  const [tasks, setTasks] = useState({ fresh: [], revisions: [] });
  const [completedTasks, setCompletedTasks] = useState({ fresh: 0, revisions: 0 }); // Track completed
  const navigate = useNavigate();

  const handleSync = () => {
    syncGitHub().then(() => {
      alert('GitHub repo synced successfully! Refreshing data...');
      window.location.reload();
    });
  };

  useEffect(() => {
    getCompanyProgress().then(res => setCompanyStats(res.data));
    getStreakData().then(res => setStreak(res.data));
    getDailyTasks().then(res => setTasks(res.data));
  }, []);

  // NOTE: A full implementation would involve tracking completed tasks across sessions.
  // This is a simplified example.
  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '2em' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Dashboard</h2>
        <div>
          <button onClick={handleSync} style={{ padding: '0.5em 1em', fontWeight: 'bold', background: '#2196f3', color: 'white', marginRight: '1em' }}>
            Sync with GitHub
          </button>
          <button onClick={() => navigate('/tasks')} style={{ padding: '0.5em 1em', fontWeight: 'bold' }}>
            Go to Today's Tasks
          </button>
        </div>
      </div>
      <div style={{ margin: '2em 0' }}>
        <h3>Today's Progress</h3>
        <div style={{ display: 'flex', gap: '2em' }}>
          <div style={{ background: '#e3f2fd', padding: '1em', borderRadius: '8px', flex: 1 }}>
            <h4>Fresh Problems</h4>
            <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#1976d2' }}>
              {completedTasks.fresh} / 5
            </div>
          </div>
          <div style={{ background: '#fff3e0', padding: '1em', borderRadius: '8px', flex: 1 }}>
            <h4>Revisions</h4>
            <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#ff9800' }}>
              {completedTasks.revisions} / 3
            </div>
          </div>
        </div>
      </div>
      <div style={{ margin: '2em 0' }}>
        <h3>Company Progress</h3>
        <div>
          {companyStats.map(stat => (
            <CompanyProgress key={stat.company} company={stat.company} solved={stat.solved} total={stat.total} />
          ))}
        </div>
      </div>
      <div style={{ margin: '2em 0' }}>
        <h3>Streak Calendar</h3>
        <StreakCalendar streak={streak} />
      </div>
    </div>
  );
}

export default Dashboard;
