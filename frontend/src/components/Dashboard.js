import React, { useEffect, useState } from 'react';
import CompanyProgress from './CompanyProgress';
import StreakCalendar from './StreakCalendar';
import { getCompanyProgress, getStreakData } from '../services/api';

function Dashboard() {
  const [companyStats, setCompanyStats] = useState([]);
  const [streak, setStreak] = useState([]);

  useEffect(() => {
    getCompanyProgress().then(res => setCompanyStats(res.data));
    getStreakData().then(res => setStreak(res.data));
  }, []);

  return (
    <div>
      <h2>Company Progress</h2>
      {companyStats.map(stat => (
        <CompanyProgress key={stat.company} company={stat.company} solved={stat.solved} total={stat.total} />
      ))}
      <h2>Streak Calendar</h2>
      <StreakCalendar streak={streak} />
    </div>
  );
}

export default Dashboard;
