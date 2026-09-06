// api/axios.js
import axios from 'axios';

const API = axios.create({
  // baseURL:'http://localhost:5000/api',
  baseURL:'http://31.97.226.122/api',
  withCredentials: true,
});

// Automatically adding token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export default API;
