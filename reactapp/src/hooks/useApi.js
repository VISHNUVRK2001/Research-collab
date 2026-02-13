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
      let message = 'Something went wrong';

      // SPECIAL CASE: If responseType was 'blob', Axios wraps the error JSON in a Blob
      if (err.response?.data instanceof Blob && err.response.data.type === 'application/json') {
        // We have to read the blob to get the actual error message
        const text = await err.response.data.text();
        const errorData = JSON.parse(text);
        message = errorData.message || message;
      } else {
        message = err.response?.data?.message || err.message || message;
      }

      setError(message);
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  };

  return { callApi, loading, error, success };
};

export default useApi;