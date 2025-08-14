import React, { useEffect, useState } from 'react';
import { getCompanyProgress, getCompanyProblems } from '../services/api';

function TargetPractice() {
  const [allCompanies, setAllCompanies] = useState([]);
  const [filteredCompanies, setFilteredCompanies] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCompany, setSelectedCompany] = useState('');
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Fetch all companies to populate the dropdown
    getCompanyProgress().then(res => {
      const companyNames = res.data.map(c => c.company);
      setAllCompanies(companyNames);
      setFilteredCompanies(companyNames);
    });
  }, []);

  useEffect(() => {
    // Filter companies based on search query
    setFilteredCompanies(
      allCompanies.filter(company =>
        company.toLowerCase().includes(searchQuery.toLowerCase())
      )
    );
  }, [searchQuery, allCompanies]);

  useEffect(() => {
    if (selectedCompany) {
      setLoading(true);
      getCompanyProblems(selectedCompany)
        .then(res => {
          setProblems(res.data);
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setProblems([]);
    }
  }, [selectedCompany]);

  const solvedProblems = problems.filter(p => p.is_solved);
  const unsolvedProblems = problems.filter(p => !p.is_solved);

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '2em' }}>
      <h2>Target Practice</h2>
      <p>Select a company to see all its problems and track your progress.</p>
      
      <input
        type="text"
        placeholder="Search for a company..."
        value={searchQuery}
        onChange={e => setSearchQuery(e.target.value)}
        style={{ padding: '0.5em', fontSize: '1em', width: '100%', boxSizing: 'border-box', marginBottom: '0.5em' }}
      />
      
      <select 
        value={selectedCompany} 
        onChange={e => setSelectedCompany(e.target.value)}
        style={{ padding: '0.5em', fontSize: '1em', width: '100%', boxSizing: 'border-box', marginBottom: '2em' }}
      >
        <option value="">-- Select a Company --</option>
        {filteredCompanies.map(company => (
          <option key={company} value={company}>{company}</option>
        ))}
      </select>

      {loading && <p>Loading problems...</p>}

      {selectedCompany && !loading && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2em' }}>
          <div>
            <h3>Done ({solvedProblems.length})</h3>
            {solvedProblems.map(problem => (
              <div key={problem.id} style={{ display: 'flex', alignItems: 'center', padding: '0.5em', borderBottom: '1px solid #eee' }}>
                <span style={{ marginRight: '1em', fontSize: '1.2em' }}>✅</span>
                <a href={problem.link} target="_blank" rel="noopener noreferrer">{problem.title}</a>
              </div>
            ))}
          </div>
          <div>
            <h3>Not Done ({unsolvedProblems.length})</h3>
            {unsolvedProblems.map(problem => (
              <div key={problem.id} style={{ display: 'flex', alignItems: 'center', padding: '0.5em', borderBottom: '1px solid #eee' }}>
                <span style={{ marginRight: '1em', fontSize: '1.2em' }}>⬜️</span>
                <a href={problem.link} target="_blank" rel="noopener noreferrer">{problem.title}</a>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default TargetPractice;
