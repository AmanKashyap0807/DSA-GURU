import axios from 'axios';

// Use the correct public backend URL
const API_URL = 'https://codeflow-backend-xyz.a.run.app/api'; // Replace with your Cloud Run URL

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
export const syncGitHub = () => axios.post(`${API_URL}/sync-github`);
export const getCompanyProblems = (companyName) => axios.get(`${API_URL}/company/${companyName}/problems`);
