import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const getDailyTasks = () => axios.get(`${API_URL}/daily-tasks`);
export const getCompanyProgress = () => axios.get(`${API_URL}/company-progress`);
export const getStreakData = () => axios.get(`${API_URL}/streak`);
export const getProblemDetails = (problemId) => axios.get(`${API_URL}/problem/${problemId}`);
export const markSolved = (problemId, isFresh) =>
  axios.post(`${API_URL}/mark-solved`, { problem_id: problemId, user_id: 1, is_fresh: isFresh });
export const skipProblem = (problemId) =>
  axios.post(`${API_URL}/skip`, { problem_id: problemId, user_id: 1 });
export const addNote = (problemId, note) =>
  axios.post(`${API_URL}/note`, { problem_id: problemId, user_id: 1, note });
export const addException = (data) =>
  axios.post(`${API_URL}/add-exception`, data);
