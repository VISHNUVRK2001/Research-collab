import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../api/axios';

const useAuth = () => {
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const login = async (email, password) => {
    try {
      const response = await axios.post('/user/login', { email, password });
      const { token, username, role, id } = response.data;
      localStorage.setItem('user', JSON.stringify({username, id}));
      document.cookie = `token=${token}; path=/;`;
      navigate(role === 'mentor' ? '/mentor/home' : '/researcher/home');
    } catch (err) {
      console.log(err);
      setError('Invalid email or password');
    }
  };

  const signup = async (username, email, mobile, password, role) => {
    try {
      await axios.post('/user/signup', { username, email, mobile, password, role });
    } catch (err) {
      setError('Failed to signup. Please try again.');
    }
  };

  const logout = () => {
    localStorage.removeItem('user');
    document.cookie = 'token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    navigate('/login');
  };

  return { login, signup, logout, error };
};

export default useAuth;