import axios from 'axios';
import { API_BASE_URL } from '@/utils/constants';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('cybershield_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('cybershield_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authApi = {
  login: (email: string, password: string) =>
    api.post('/auth/login/', { email, password }),
  register: (data: Record<string, unknown>) =>
    api.post('/auth/register/', data),
  logout: () => api.post('/auth/logout/'),
  me: () => api.get('/auth/me/'),
};

export const incidentsApi = {
  getAll: (params?: Record<string, string>) =>
    api.get('/incidents/', { params }),
  getById: (id: string) => api.get(`/incidents/${id}/`),
  create: (data: Record<string, unknown>) => api.post('/incidents/', data),
  update: (id: string, data: Record<string, unknown>) =>
    api.put(`/incidents/${id}/`, data),
  delete: (id: string) => api.delete(`/incidents/${id}/`),
};

export const vulnerabilitiesApi = {
  getAll: (params?: Record<string, string>) =>
    api.get('/vulnerabilities/', { params }),
  getById: (id: string) => api.get(`/vulnerabilities/${id}/`),
};

export const usersApi = {
  getAll: () => api.get('/users/'),
  getById: (id: string) => api.get(`/users/${id}/`),
};

export const reportsApi = {
  getDashboard: () => api.get('/reports/dashboard/'),
  export: (format: string) => api.get(`/reports/export/?format=${format}`),
};

export default api;
