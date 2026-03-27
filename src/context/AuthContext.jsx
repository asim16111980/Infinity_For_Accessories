import { createContext, useContext, useState, useEffect } from 'react';
import { authApi } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored) : null;
  });

  const login = async (email, password) => {
    const { data } = await authApi.login({ email, password });
    setUser(data);
    localStorage.setItem('user', JSON.stringify(data));
    return data;
  };

  const register = async (name, email, password, phone) => {
    const { data } = await authApi.register({ name, email, password, phone });
    setUser(data);
    localStorage.setItem('user', JSON.stringify(data));
    return data;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  // Verify token on mount
  useEffect(() => {
    const verifyToken = async () => {
      const stored = localStorage.getItem('user');
      if (stored) {
        const storedUser = JSON.parse(stored);
        if (storedUser?.token) {
          try {
            const { data } = await authApi.getMe();
            // Preserve token while updating user data
            const updatedUser = { ...data.user, token: storedUser.token };
            setUser(updatedUser);
            localStorage.setItem('user', JSON.stringify(updatedUser));
          } catch (error) {
            console.error('Token verification failed:', error);
            logout();
          }
          return;
        }
      }
      // If no valid stored user, ensure state is clear
      setUser(null);
    };
    verifyToken();
  }, []); /* Run once on mount */

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
