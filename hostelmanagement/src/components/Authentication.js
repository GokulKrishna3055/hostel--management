import axios from 'axios';

const API_URL = 'http://localhost:5000';

export const register = async (userName, passWord) => {
    try {
        await axios.post(`${API_URL}/admin-register`, { userName, passWord });
    } catch (err) {
        console.error('Error During Registration:', err.response ? err.response.data : err.message);
        throw new Error(err.response?.data?.message || 'Registration failed'); 
    }
};

export const login = async (userName, passWord) => {
    try {
      const response = await axios.post(`${API_URL}/admin-login`, { userName, passWord });
      const token = response.data.token;
  
      if (token) {
        console.log(`JWT Token: ${token}`);
        localStorage.setItem('token', token);
      } else {
        console.error('No token received.');
      }
  
      return token;
    } catch (err) {
      console.error('Error During Login:', err.response ? err.response.data : err.message);
      throw new Error(err.response?.data?.message || 'Login Failed');
    }
  };
  

export const getToken = () => {
    return localStorage.getItem('token');
};

export const isLoggedIn = () => {
    const token = getToken();
    return token !== null;
};

export const logout = () => {
    localStorage.removeItem('token');
};