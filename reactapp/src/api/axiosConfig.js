import axios from 'axios';

axios.create = () => {}

const instance = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL
});

instance?.interceptors?.request?.use(config => {
  // const token = Cookies.get('token');
  const user = JSON.parse(localStorage.getItem('user'))
  if (user?.token){
    config.headers.Authorization = `Bearer ${user.token}`;
  }
  return config;
});

export default instance;