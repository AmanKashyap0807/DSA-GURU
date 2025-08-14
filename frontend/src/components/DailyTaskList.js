import React, { useEffect, useState } from 'react';
import ProblemCard from './ProblemCard';
import { getDailyTasks } from '../services/api';

function DailyTaskList() {
  const [freshTasks, setFreshTasks] = useState([]);
  const [revisionTasks, setRevisionTasks] = useState([]);

  useEffect(() => {
    getDailyTasks().then(res => {
      setFreshTasks(res.data.fresh);
      setRevisionTasks(res.data.revisions);
    });
  }, []);

  // FIX: Handle task completion/skipping without a page reload
  const handleTaskAction = (problemId) => {
    setFreshTasks(currentTasks => currentTasks.filter(id => id !== problemId));
    setRevisionTasks(currentTasks => currentTasks.filter(id => id !== problemId));
  };

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '2em' }}>
      <h2>Today's Tasks</h2>
      <div style={{ marginBottom: '2em' }}>
        <h3>Fresh Problems</h3>
        {freshTasks.length === 0 && <p>No fresh problems today!</p>}
        {freshTasks.map(pid => (
          <ProblemCard key={pid} problemId={pid} isFresh={true} onTaskAction={handleTaskAction} />
        ))}
      </div>
      <div>
        <h3>Revision Problems</h3>
        {revisionTasks.length === 0 && <p>No revision problems today!</p>}
        {revisionTasks.map(pid => (
          <ProblemCard key={pid} problemId={pid} isFresh={false} onTaskAction={handleTaskAction} />
        ))}
      </div>
    </div>
  );
}

export default DailyTaskList;
