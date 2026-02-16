import axios from 'axios';
import { enums } from '../constants';
import { getData, removeData } from '../store';

export const api = axios.create({
  baseURL: process.env.REACT_APP_BASE_URL || 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

/**
 * Request interceptor
 * Добавляет JWT токен, если он есть
 */
api.interceptors.request.use(
  async config => {
    const token = await getData(enums.TOKEN);

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  error => Promise.reject(error),
);

/**
 * Response interceptor
 * Централизованная обработка ошибок
 */
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      removeData(enums.TOKEN);
      removeData(enums.USER);
      window.location.href = '/login';
    }

    return Promise.reject(error);
  },
);
