
import axios from 'axios';
import auth from '../../Firebase/firebase.config';

const Api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
});

Api.interceptors.request.use(async (config) => {
  const user = auth.currentUser;

  if (user) {
    const token = await user.getIdToken();

    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default Api;
