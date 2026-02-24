import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

// Cases
export const getCases = (params) => API.get('/cases', { params });
export const createCase = (data) => API.post('/cases', data);
export const updateCase = (id, data) => API.put(`/cases/${id}`, data);
export const deleteCase = (id) => API.delete(`/cases/${id}`);

// Documents
export const getDocuments = (params) => API.get('/documents', { params });
export const createDocument = (data) => API.post('/documents', data);
export const updateDocument = (id, data) => API.put(`/documents/${id}`, data);
export const deleteDocument = (id) => API.delete(`/documents/${id}`);

// Tasks
export const getTasks = (params) => API.get('/tasks', { params });
export const createTask = (data) => API.post('/tasks', data);
export const updateTask = (id, data) => API.put(`/tasks/${id}`, data);
export const deleteTask = (id) => API.delete(`/tasks/${id}`);

// Deadlines
export const getDeadlines = (params) => API.get('/deadlines', { params });
export const createDeadline = (data) => API.post('/deadlines', data);
export const updateDeadline = (id, data) => API.put(`/deadlines/${id}`, data);
export const deleteDeadline = (id) => API.delete(`/deadlines/${id}`);
