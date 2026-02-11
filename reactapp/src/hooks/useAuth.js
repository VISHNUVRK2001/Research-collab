import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../api/axiosConfig';
import { toast } from 'react-toastify';
import { jwtDecode } from 'jwt-decode';
import Cookies from 'js-cookie'; // Import js-cookie

const useAuth = () => {
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Function to extract role from JWT using js-cookie
  const getUserRole = () => {
    const token = Cookies.get('token'); // Simple one-liner to get cookie
    if (!token){
      toast.success('Session Expired');
      navigate('/login');
    } 

    try {
      const decoded = jwtDecode(token);
      return decoded.role; 
    } catch (err) {
      console.error("Invalid token format:", err);
      return null;
    }
  };

  const login = async (email, password) => {
    try {
      const response = await axios.post('/user/login', { email, password });
      const { token, username, id } = response.data;
      
      localStorage.setItem('user', JSON.stringify({ username, id }));
      
      // Set cookie using js-cookie
      // expires: 1 means 1 day. You can also use fractions like 1/24 for 1 hour.
      Cookies.set('token', token, { expires: 1, path: '/' });
      
      const role = getUserRole();
      toast.success('Login successful!');
      
      // Navigate based on role
      navigate(role === 'mentor' ? '/home' : '/home');

    } catch (err) {
      const message = err.response?.data?.message || 'Invalid email or password';
      setError(message);
      toast.error(message);
    }
  };

  const signup = async (username, email, mobile, password, role) => {
    try {
      await axios.post('/user/signup', { username, email, mobile, password, role });
      toast.success('Signup successful! Please login.');
      navigate('/login');
      return true;
    } catch (err) {
      console.log(err);
      const message = err.response?.data?.message || 'Failed to signup.';
      setError(message);
      toast.error(message);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('user');
    
    // Remove cookie using js-cookie
    Cookies.remove('token', { path: '/' });
    
    toast.info('Logged out successfully');
    navigate('/login');
  };

  return { login, signup, logout, getUserRole, error };
};

export default useAuth;