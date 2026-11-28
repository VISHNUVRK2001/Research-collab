import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from '../api/axiosConfig';
import { toast } from 'react-toastify';
import { jwtDecode } from 'jwt-decode';
import Cookies from 'js-cookie'; // Import js-cookie

const useAuth = () => {
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const location = useLocation()

  // Function to extract role from JWT using js-cookie
  const getUserRole = () => {
    // const token = Cookies.get('token'); // Simple one-liner to get cookie
    const user = JSON.parse(localStorage.getItem('user'))
    if (!user?.token) {
      // 3. Define the paths where you DON'T want the error to show
      const publicPaths = ['/login', '/signup'];
      
      if (!publicPaths.includes(location.pathname)) {
        toast.error('Session Expired');
        navigate('/login');
      }
      return null;
    } 

    try {
      const decoded = jwtDecode(user?.token);
      return decoded.role; 
    } catch (err) {
      console.error("Invalid token format:", err);
      return null;
    }
  };

  const login = async (email, password) => {
    try {
      const response = await axios.post('/user/login', { email, password });
      const { token, username } = response.data;
      
      localStorage.setItem('user', JSON.stringify({ username, token}));
      
      // Set cookie using js-cookie
      Cookies.set('token', token, { expires: 1, path: '/' });
      
      const role = getUserRole();
      toast.success('Login successful!');
      
      // Navigate based on role
      navigate(role === 'mentor' ? '/home' : '/home');

    } catch (err) {
      console.log(err);
      const message = err.response?.data?.message || (!err.response ? 'Cannot connect to backend server (http://localhost:8080)' : 'Invalid email or password');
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