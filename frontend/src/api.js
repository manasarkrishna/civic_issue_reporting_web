import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Issues API endpoints
export const issuesAPI = {
  // Get all issues (with optional status filter)
  getAll: (status = '') => {
    const params = status ? { status } : {};
    return api.get('/issues', { params });
  },
  
  // Get single issue by ID
  getById: (id) => api.get(`/issues/${id}`),
  
  // Create new issue
  create: (issueData) => api.post('/issues', issueData),
  
  // Update issue
  update: (id, issueData) => api.put(`/issues/${id}`, issueData),
};

export default api;
