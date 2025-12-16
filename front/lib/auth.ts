import { authAPI } from './api';
import { User, LoginData, RegisterData } from '@/types';

export const setAuthToken = (token: string) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('token', token);
  }
};

export const getAuthToken = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('token');
  }
  return null;
};

export const setUser = (user: User) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('user', JSON.stringify(user));
  }
};

export const getUser = (): User | null => {
  if (typeof window !== 'undefined') {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      return JSON.parse(userStr);
    }
  }
  return null;
};

export const clearAuth = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
};

export const login = async (data: LoginData) => {
  const response = await authAPI.login(data);
  const { token, user } = response.data;
  setAuthToken(token);
  setUser(user);
  return { token, user };
};

export const register = async (data: RegisterData) => {
  const response = await authAPI.register(data);
  const { token, user } = response.data;
  setAuthToken(token);
  setUser(user);
  return { token, user };
};

export const logout = () => {
  clearAuth();
  if (typeof window !== 'undefined') {
    window.location.href = '/login';
  }
};

export const isAuthenticated = (): boolean => {
  return getAuthToken() !== null;
};

