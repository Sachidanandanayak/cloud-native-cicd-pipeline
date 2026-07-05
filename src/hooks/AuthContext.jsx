import React, { createContext, useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from './ToastContext';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [user, setUser] = useState(null);
  const { addToast } = useToast();

  const login = async (email, password) => {
    try {
      const formData = new URLSearchParams();
      formData.append('username', email); // FastAPI OAuth2 uses 'username'
      formData.append('password', password);

      const response = await fetch('http://127.0.0.1:8000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formData.toString(),
      });

      if (response.ok) {
        const data = await response.json();
        setToken(data.access_token);
        localStorage.setItem('token', data.access_token);
        addToast('Successfully logged in!', 'success');
        return true;
      } else {
        const errData = await response.json();
        addToast(errData.detail || 'Login failed', 'error');
        return false;
      }
    } catch (err) {
      addToast('Network error during login', 'error');
      return false;
    }
  };

  const register = async (fullName, email, password) => {
    try {
      const response = await fetch('http://127.0.0.1:8000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ full_name: fullName, email, password }),
      });

      if (response.ok) {
        addToast('Registration successful! Please log in.', 'success');
        return true;
      } else {
        const errData = await response.json();
        addToast(errData.detail || 'Registration failed', 'error');
        return false;
      }
    } catch (err) {
      addToast('Network error during registration', 'error');
      return false;
    }
  };

  const logout = () => {
    setToken(null);
    localStorage.removeItem('token');
    addToast('You have been logged out', 'info');
  };

  return (
    <AuthContext.Provider value={{ token, user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
