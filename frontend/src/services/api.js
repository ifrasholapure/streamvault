/**
 * API Service - Axios instance with auth interceptors
 */
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      localStorage.removeItem('selectedProfile');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth
export const authAPI = {
  signup: (data) => api.post('/auth/signup', data),
  login: (data) => api.post('/auth/login', data),
  logout: () => api.post('/auth/logout'),
  getMe: () => api.get('/auth/me')
};

// Movies
export const moviesAPI = {
  getAll: (params) => api.get('/movies', { params }),
  getById: (id) => api.get(`/movies/${id}`),
  search: (params) => api.get('/movies/search', { params }),
  getTrending: () => api.get('/movies/trending'),
  getNewReleases: () => api.get('/movies/new-releases'),
  getByGenre: (genre) => api.get(`/movies/genre/${genre}`),
  getContinueWatching: (profileId) => api.get(`/movies/continue-watching/${profileId}`),
  updateProgress: (profileId, movieId, data) => api.put(`/movies/progress/${profileId}/${movieId}`, data)
};

// Profiles
export const profilesAPI = {
  getAll: () => api.get('/profiles'),
  create: (data) => api.post('/profiles', data),
  update: (id, data) => api.put(`/profiles/${id}`, data),
  delete: (id) => api.delete(`/profiles/${id}`),
  getWatchlist: (profileId) => api.get(`/profiles/${profileId}/watchlist`),
  toggleWatchlist: (profileId, movieId) => api.post(`/profiles/${profileId}/watchlist/${movieId}`),
  rateMovie: (profileId, movieId, action) => api.post(`/profiles/${profileId}/rate/${movieId}`, { action })
};

// Payments
export const paymentsAPI = {
  createCheckout: (plan) => api.post('/payments/create-checkout-session', { plan }),
  getPortal: () => api.post('/payments/customer-portal'),
  getSubscriptionStatus: () => api.get('/payments/subscription-status')
};

// Admin
export const adminAPI = {
  getDashboard: () => api.get('/admin/dashboard'),
  getUsers: () => api.get('/admin/users'),
  blockUser: (id, block) => api.put(`/admin/users/${id}/block`, { block }),
  addMovie: (data) => {
    const fd = new FormData();
    Object.entries(data).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') {
        if (v instanceof File) fd.append(k, v);
        else if (Array.isArray(v)) fd.append(k, v.join(','));
        else if (typeof v === 'object') fd.append(k, JSON.stringify(v));
        else fd.append(k, v);
      }
    });
    return api.post('/admin/movies', fd);
  },
  updateMovie: (id, data) => {
    const fd = new FormData();
    Object.entries(data).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') {
        if (v instanceof File) fd.append(k, v);
        else if (Array.isArray(v)) fd.append(k, v.join(','));
        else if (typeof v === 'object') fd.append(k, JSON.stringify(v));
        else fd.append(k, v);
      }
    });
    return api.put(`/admin/movies/${id}`, fd);
  },
  deleteMovie: (id) => api.delete(`/admin/movies/${id}`)
};

export default api;
