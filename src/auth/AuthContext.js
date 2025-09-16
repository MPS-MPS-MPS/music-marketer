// src/auth/AuthContext.js
import React, { createContext, useState, useEffect } from 'react';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';
import api from '../api/api';

// Web-compatible storage functions
const getItem = async (key) => {
  if (Platform.OS === 'web') {
    return localStorage.getItem(key);
  } else {
    return await SecureStore.getItemAsync(key);
  }
};

const setItem = async (key, value) => {
  if (Platform.OS === 'web') {
    localStorage.setItem(key, value);
  } else {
    await SecureStore.setItemAsync(key, value);
  }
};

const deleteItem = async (key) => {
  if (Platform.OS === 'web') {
    localStorage.removeItem(key);
  } else {
    await SecureStore.deleteItemAsync(key);
  }
};

export const AuthContext = createContext();



export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  

  useEffect(() => {
    const restore = async () => {
      try {
        console.log('AuthContext: Starting token restore...');
        const t = await getItem('userToken');
        console.log('AuthContext: Retrieved token:', t);
        if (t) {
          setToken(t);
          // For now, we'll set a mock user since we're not fetching from backend
          setUser({ id: '1', email: 'user@example.com', name: 'Music Marketer User' });
          console.log('AuthContext: Token restored, user set');
        } else {
          console.log('AuthContext: No token found');
        }
        setLoading(false);
        console.log('AuthContext: Loading set to false');
      } catch (error) {
        console.error('Error restoring token:', error);
        setLoading(false);
      }
    };
    restore();
  }, []);

  const signIn = async (token, user) => {
    try {
      console.log('AuthContext signIn called with:', token, user);
      await setItem('userToken', token);
      setToken(token);
      setUser(user);
      console.log('AuthContext signIn completed successfully');
    } catch (error) {
      console.error('AuthContext signIn error:', error);
      throw error;
    }
  };
  
/*
  const signIn = async (email, password) => {
    const res = await api.post('/auth/login', { email, password });
    const { token: t, user: u } = res.data;
    await SecureStore.setItemAsync('userToken', t);
    setToken(t);
    setUser(u);
  };
*/
  const signOut = async () => {
    await deleteItem('userToken');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ token, user, loading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook to use auth context
export const useAuth = () => {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
