import React, { useEffect, useState } from 'react';
import { getProblemDetails, markSolved, skipProblem, addNote } from '../services/api';

function ProblemCard({ problemId, isFresh, onTaskAction }) {
  const [problem, setProblem] = useState(null);
  const [note, setNote] = useState('');

  useEffect(() => {
    getProblemDetails(problemId).then(res => setProblem(res.data));
  }, [problemId]);

  const handleSolved = () => {
    markSolved(problemId, isFresh).then(() => onTaskAction(problemId));
  };

  const handleSkip = () => {
    skipProblem(problemId).then(() => onTaskAction(problemId));
  };

  const handleNote = () => {
    addNote(problemId, note).then(() => setNote(''));
  };

  if (!problem) return null;

  return (
    <div style={{
      border: '1px solid #ccc',
      margin: '1em 0',
      padding: '1em',
      borderRadius: '8px',
      background: '#fafafa',
      boxShadow: '0 2px 8px rgba(0,0,0,0.03)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5em' }}>
        <span style={{
          background: '#1976d2',
          color: 'white',
          borderRadius: '4px',
          padding: '2px 8px',
          fontSize: '0.9em',
          marginRight: '1em'
        }}>{problem.company}</span>
        <a href={problem.link} target="_blank" rel="noopener noreferrer" style={{ fontWeight: 'bold', fontSize: '1.1em' }}>
          {problem.title}
        </a>
      </div>
      <div style={{ marginBottom: '0.5em' }}>
        <button onClick={handleSolved} style={{ marginRight: '1em', background: '#43a047', color: 'white', border: 'none', padding: '0.5em 1em', borderRadius: '4px' }}>✅ Solved</button>
        <button onClick={handleSkip} style={{ background: '#e53935', color: 'white', border: 'none', padding: '0.5em 1em', borderRadius: '4px' }}>⏭️ Skip</button>
      </div>
      <div>
        <textarea
          value={note}
          onChange={e => setNote(e.target.value)}
          placeholder="Add notes..."
          rows={2}
          style={{ width: '100%', marginTop: '0.5em', borderRadius: '4px', border: '1px solid #bbb', padding: '0.5em' }}
        />
        <button onClick={handleNote} style={{ marginTop: '0.5em', background: '#1976d2', color: 'white', border: 'none', padding: '0.4em 1em', borderRadius: '4px' }}>📝 Save Note</button>
      </div>
    </div>
  );
}

export default ProblemCard;
