import React, { useEffect, useState } from 'react';
import ProblemCard from './ProblemCard';
import { getDailyTasks } from '../services/api';

function DailyTaskList() {
  const [tasks, setTasks] = useState({ fresh: [], revisions: [] });

  useEffect(() => {
    getDailyTasks().then(res => setTasks(res.data));
  }, []);

  return (
    <div>
      <h2>Fresh Problems</h2>
      {tasks.fresh.length === 0 && <p>No fresh problems today!</p>}
      {tasks.fresh.map(pid => (
        <ProblemCard key={pid} problemId={pid} isFresh={true} />
      ))}
      <h2>Revisions</h2>
      {tasks.revisions.length === 0 && <p>No revision problems today!</p>}
      {tasks.revisions.map(pid => (
        <ProblemCard key={pid} problemId={pid} isFresh={false} />
      ))}
    </div>
  );
}

export default DailyTaskList;
