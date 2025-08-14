import React from 'react';

function StreakCalendar({ streak }) {
  // streak: [{ date: 'YYYY-MM-DD', completed: true }]
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', maxWidth: '350px' }}>
      {streak.map(day => (
        <div
          key={day.date}
          title={day.date}
          style={{
            width: '20px',
            height: '20px',
            margin: '2px',
            background: day.completed ? '#1976d2' : '#eee',
            opacity: day.completed ? 0.8 : 0.3,
            borderRadius: '3px'
          }}
        />
      ))}
    </div>
  );
}

export default StreakCalendar;
