import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  withCredentials: true, // Important for cookies (refresh tokens etc.)
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add token if needed (currently using cookies or local storage)
api.interceptors.request.use(
  (config) => {
    // If you store access token in local storage, attach it here
    const user = localStorage.getItem('aura_scandia_user');
    if (user) {
      const parsedUser = JSON.parse(user);
      if (parsedUser.token) {
        config.headers.Authorization = `Bearer ${parsedUser.token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
