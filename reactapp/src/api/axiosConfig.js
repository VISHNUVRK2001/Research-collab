import axios from 'axios';

const instance = axios.create({
  baseURL: 'https://8080-ffeecfdcafdeffdaacfcfdcccddeffebffdbedbfd.premiumproject.examly.io/'
});

instance.interceptors.request.use(config => {
  const token = document.cookie.split('; ').find(row => row.startsWith('token='))?.split('=')[1];
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default instance;