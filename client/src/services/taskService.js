import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: { 'Content-Type': 'application/json' },
});

export const getErrorMessage = (error) => {
  const response = error.response?.data;
  if (Array.isArray(response?.details) && response.details.length > 0) {
    return response.details.join('. ');
  }
  return response?.error || error.message || 'Something went wrong. Please try again.';
};

export const fetchTasks = async (params = {}) => {
  const query = Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== '' && value !== null && value !== undefined),
  );
  const { data } = await api.get('/tasks', { params: query });
  return data;
};

export const fetchTask = async (id) => {
  const { data } = await api.get(`/tasks/${id}`);
  return data.data;
};

export const createTask = async (task) => {
  const { data } = await api.post('/tasks', task);
  return data.data;
};

export const updateTask = async (id, updates) => {
  const { data } = await api.put(`/tasks/${id}`, updates);
  return data.data;
};

export const updateStatus = async (id, status) => {
  const { data } = await api.patch(`/tasks/${id}/status`, { status });
  return data.data;
};

export const deleteTask = async (id) => {
  const { data } = await api.delete(`/tasks/${id}`);
  return data;
};

export const getStats = async () => {
  const { data } = await api.get('/stats');
  return data.data;
};

export const getHealth = async () => {
  const { data } = await api.get('/health');
  return data.data;
};
