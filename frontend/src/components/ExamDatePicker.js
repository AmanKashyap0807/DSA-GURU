import React, { useState } from 'react';
import { addException } from '../services/api';

function ExamDatePicker() {
  const [date, setDate] = useState('');
  const [type, setType] = useState('exam');

  const handleSubmit = () => {
    addException({ user_id: 1, date, type, revision_limit: 3 }).then(() => {
      alert('Exception added!');
      setDate('');
    });
  };

  return (
    <div>
      <h2>Add Exam/Busy Day</h2>
      <input
        type="date"
        value={date}
        onChange={e => setDate(e.target.value)}
      />
      <select value={type} onChange={e => setType(e.target.value)}>
        <option value="exam">Exam</option>
        <option value="busy">Busy</option>
      </select>
      <button onClick={handleSubmit}>Add</button>
    </div>
  );
}

export default ExamDatePicker;
