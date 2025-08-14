import React from 'react';

function CompanyProgress({ company, solved, total }) {
  const percent = total ? Math.round((solved / total) * 100) : 0;
  return (
    <div style={{ marginBottom: '1em' }}>
      <h4>{company}</h4>
      <div style={{ background: '#eee', height: '20px', width: '100%', borderRadius: '5px' }}>
        <div
          style={{
            background: '#4caf50',
            width: `${percent}%`,
            height: '100%',
            borderRadius: '5px'
          }}
        />
      </div>
      <span>{solved}/{total} ({percent}%)</span>
    </div>
  );
}

export default CompanyProgress;
