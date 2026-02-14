import { useState } from 'react';
import axios from '../api/axiosConfig';

const useApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  // Added 'config' parameter to allow passing responseType: 'blob'
  const callApi = async (url, method = 'GET', body = null, config = {}) => {
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const response = await axios({
        url,
        method,
        data: body,
        ...config // Spread additional config here (headers, responseType, etc.)
      });

      setSuccess(true);
      return response.data;
    } catch (err) {
      const message = err.response?.data?.message || err.message || 'Something went wrong';
      setError(message);
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  };

  return { callApi, loading, error, success };
};

export default useApi;