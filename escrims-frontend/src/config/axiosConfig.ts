import axios from 'axios';
import { AUTH_TOKEN_KEY } from '../constants/appConstants';
import { getStoredSessionUser } from '../utils/authUtils';

const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:8081';

export const isMockMode = (): boolean =>
  import.meta.env.VITE_USE_MOCK === 'true';

const apiClient = axios.create({
  baseURL: `${API_BASE}/v1/api`,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});


apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem(AUTH_TOKEN_KEY);
  if (token) {
    config.headers.Authorization = token.startsWith('Bearer')
      ? token
      : `Bearer ${token}`;
  }

  const user = getStoredSessionUser();
  if (user?.username) {
    config.headers['X-User-Name'] = user.username;
    config.headers['X-User-Role'] = user.role ?? 'USER';
  }

  return config;
});


apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const data = error.response?.data;
    const message =
      data?.detail ??
      data?.mensaje ??
      data?.error ??
      data?.message ??
      data?.title ??
      error.message ??
      'Error de conexión con el servidor';
    return Promise.reject(new Error(message));
  },
);

export default apiClient;
