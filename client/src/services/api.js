import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

export const eventService = {
  getAll: (params) => api.get('/events', { params }),
  getById: (id) => api.get(`/events/${id}`),
  create: (data) => api.post('/events', data),
  update: (id, data) => api.put(`/events/${id}`, data),
  delete: (id) => api.delete(`/events/${id}`),
};

// Fixing method above and adding more
export const participantService = {
  register: (data) => api.post('/participants', data),
  cancel: (id) => api.delete(`/participants/${id}`),
  getByEvent: (eventId) => api.get(`/participants/event/${eventId}`),
};

export const adminService = {
  getStats: () => api.get('/admin/dashboard'),
};

export default api;
