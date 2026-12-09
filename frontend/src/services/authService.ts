import axios from 'axios';
import api from './api';

// Fallback helpers to support demo mode when backend is not running.
const makeFakeTokens = (email: string) => ({
  accessToken: `demo-access-${btoa(email).slice(0, 12)}`,
  refreshToken: `demo-refresh-${btoa(email).slice(0, 12)}`,
});

const getErrorMessage = (error: unknown) => {
  if (axios.isAxiosError(error)) {
    return (error.response?.data as { message?: string } | undefined)?.message || error.message || 'Unable to complete request.';
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'Unable to complete request.';
};

export const register = async (payload: { firstName: string; lastName: string; email: string; password: string }) => {
  try {
    return await api.post('/auth/register', payload);
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      throw new Error(getErrorMessage(error));
    }

    const user = {
      id: `u-${Date.now()}`,
      firstName: payload.firstName,
      lastName: payload.lastName,
      email: payload.email,
      role: 'customer',
    } as any;
    const tokens = makeFakeTokens(payload.email);
    return { data: { user, accessToken: tokens.accessToken, refreshToken: tokens.refreshToken } } as any;
  }
};

export const login = async (payload: { email: string; password: string }) => {
  try {
    return await api.post('/auth/login', payload);
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      throw new Error(getErrorMessage(error));
    }

    const user = { id: `u-demo`, firstName: 'Demo', lastName: 'User', email: payload.email, role: 'customer' } as any;
    const tokens = makeFakeTokens(payload.email);
    return { data: { user, accessToken: tokens.accessToken, refreshToken: tokens.refreshToken } } as any;
  }
};

export const forgotPassword = (email: string) => api.post('/auth/forgot-password', { email });
export const resetPassword = (token: string, password: string) => api.post('/auth/reset-password', { token, password });
export const getProfile = () => api.get('/auth/profile');
export const logoutRequest = (refreshToken: string | null) => api.post('/auth/logout', { refreshToken });
