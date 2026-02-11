import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../api/axiosConfig';
import { toast } from 'react-toastify'; // 1. Import toast

const useAuth = () => {
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const login = async (email, password) => {
    try {
      const response = await axios.post('/user/login', { email, password });
      const { token, username, role, id } = response.data;
      
      localStorage.setItem('user', JSON.stringify({username, id}));
      document.cookie = `token=${token}; path=/;`;
      
      toast.success('Login successful!'); // Success notification
      navigate(role === 'mentor' ? '/home' : '/home');
    } catch (err) {
      const message = err.response?.data?.message || 'Invalid email or password';
      setError(message);
      toast.error(message); // 2. Trigger error toast
    }
  };

  const signup = async (username, email, mobile, password, role) => {
    try {
      await axios.post('/user/signup', { username, email, mobile, password, role });
      toast.success('Signup successful! Please login.');
      navigate('/login');
      return true
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to signup. Please try again.';
      setError(message);
      toast.error(message); // 2. Trigger error toast
      return false
    }
  };

  const logout = () => {
    localStorage.removeItem('user');
    document.cookie = 'token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    toast.info('Logged out successfully');
    navigate('/login');
  };

  return { login, signup, logout, error };
};

export default useAuth;