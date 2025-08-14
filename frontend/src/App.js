import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import DailyTaskList from './components/DailyTaskList';
import ExamDatePicker from './components/ExamDatePicker';

function App() {
  return (
    <Router>
      <div>
        <h1>CodeFlow Master</h1>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/tasks" element={<DailyTaskList />} />
          <Route path="/exam" element={<ExamDatePicker />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
