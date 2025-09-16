import axios from 'axios';

const API_URL = 'http://localhost:4000'; // or your computer IP if testing on phone

const api = axios.create({
  baseURL: API_URL
});

// Login function for json-server
export const loginUser = async (email, password) => {
  const res = await api.get(`/users?email=${email}&password=${password}`);
  if (res.data.length > 0) {
    return { token: 'fake-token', user: res.data[0] }; // fake token for Phase 1
  } else {
    throw new Error('Invalid credentials');
  }
};

export default api;
