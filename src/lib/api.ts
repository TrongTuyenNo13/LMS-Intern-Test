import axios from 'axios';

export const authApi = axios.create({
  baseURL: 'https://dummyjson.com',
  headers: { 'Content-type': 'application/json'},
});

export const courseApi = axios.create({
  baseURL: 'https://6938e7e24618a71d77d19513.mockapi.io/api/v1',
  headers: { 'Content-type': 'application/json'},
});