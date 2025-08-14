import React from 'react';

function CompanyProgress({ company, solved, total }) {
  const percent = total ? Math.round((solved / total) * 100) : 0;
  return (
    <div style={{ marginBottom: '1em', padding: '0.5em 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontWeight: 'bold', fontSize: '1.1em' }}>{company}</span>
        <span style={{ fontSize: '0.95em', color: '#666' }}>{solved}/{total} ({percent}%)</span>
      </div>
      <div style={{ background: '#eee', height: '16px', width: '100%', borderRadius: '8px', marginTop: '4px' }}>
        <div
          style={{
            background: percent > 80 ? '#43a047' : percent > 50 ? '#ffa726' : '#e53935',
            width: `${percent}%`,
            height: '100%',
            borderRadius: '8px',
            transition: 'width 0.5s'
          }}
        />
      </div>
    </div>
  );
}

export default CompanyProgress;
