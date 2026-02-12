import { useState } from 'react';
import axios from '../api/axiosConfig';

const useApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const callApi = async (url, method = 'GET', body = null, customHeaders = {}) => {
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const response = await axios({
        url,
        method,
        data: body
      });

      setSuccess(true);
      return response.data; // Axios stores the JSON response in the 'data' property
    } catch (err) {
      // Axios stores backend error messages in err.response.data
      const message = err.response?.data?.message || err.message || 'Something went wrong';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { callApi, loading, error, success };
};

export default useApi;