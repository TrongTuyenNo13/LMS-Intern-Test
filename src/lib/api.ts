import axios from 'axios';
import Cookies from 'js-cookie';
import { API_BASE_URL, AUTH_API_URL, COOKIE_NAME } from './constants';


export const authApi = axios.create({
  baseURL: AUTH_API_URL,
  headers: {'Content-Type': 'application/json'},
});

export const courseApi = axios.create({
  baseURL: API_BASE_URL,
  headers: {'Content-Type': 'application/json'},
});

courseApi.interceptors.request.use(
  (config) => {
    const token = Cookies.get(COOKIE_NAME);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

courseApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      Cookies.remove(COOKIE_NAME);
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);