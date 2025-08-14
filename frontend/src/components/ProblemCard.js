import React, { useEffect, useState } from 'react';
import { getProblemDetails, markSolved, skipProblem, addNote } from '../services/api';

function ProblemCard({ problemId, isFresh }) {
  const [problem, setProblem] = useState(null);
  const [note, setNote] = useState('');

  useEffect(() => {
    getProblemDetails(problemId).then(res => setProblem(res.data));
  }, [problemId]);

  const handleSolved = () => {
    markSolved(problemId, isFresh).then(() => window.location.reload());
  };

  const handleSkip = () => {
    skipProblem(problemId).then(() => window.location.reload());
  };

  const handleNote = () => {
    addNote(problemId, note).then(() => setNote(''));
  };

  if (!problem) return null;

  return (
    <div style={{ border: '1px solid #ccc', margin: '1em 0', padding: '1em', borderRadius: '5px' }}>
      <a href={problem.link} target="_blank" rel="noopener noreferrer">{problem.title}</a>
      <div>
        <button onClick={handleSolved}>✅ Solved</button>
        <button onClick={handleSkip}>⏭️ Skip</button>
      </div>
      <div>
        <textarea
          value={note}
          onChange={e => setNote(e.target.value)}
          placeholder="Add notes..."
          rows={2}
          style={{ width: '100%', marginTop: '0.5em' }}
        />
        <button onClick={handleNote}>📝 Save Note</button>
      </div>
    </div>
  );
}

export default ProblemCard;
