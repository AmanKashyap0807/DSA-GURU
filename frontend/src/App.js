import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import DailyTaskList from './components/DailyTaskList';
import ExamDatePicker from './components/ExamDatePicker';
import TargetPractice from './components/TargetPractice'; // Import new component
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <h1>CodeFlow Master</h1>
          <div>
            <a href="/">Dashboard</a>
            <a href="/tasks">Today's Tasks</a>
            <a href="/target-practice">Target Practice</a> {/* Add new link */}
            <a href="/exam">Exam Mode</a>
          </div>
        </nav>
        <main>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/tasks" element={<DailyTaskList />} />
            <Route path="/target-practice" element={<TargetPractice />} /> {/* Add new route */}
            <Route path="/exam" element={<ExamDatePicker />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
