
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { User } from '../../types';

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  status: 'idle' | 'loading' | 'failed';
}

const savedUser = localStorage.getItem('cartix_user');
const savedAccessToken = localStorage.getItem('cartix_access_token');
const savedRefreshToken = localStorage.getItem('cartix_refresh_token');

const initialState: AuthState = {
  user: savedUser ? JSON.parse(savedUser) : null,
  accessToken: savedAccessToken || null,
  refreshToken: savedRefreshToken || null,
  status: 'idle',
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action: PayloadAction<{ user: User; accessToken: string; refreshToken: string }>) => {
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      state.status = 'idle';
      localStorage.setItem('cartix_user', JSON.stringify(action.payload.user));
      localStorage.setItem('cartix_access_token', action.payload.accessToken);
      localStorage.setItem('cartix_refresh_token', action.payload.refreshToken);
    },
    logout: (state) => {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      localStorage.removeItem('cartix_user');
      localStorage.removeItem('cartix_access_token');
      localStorage.removeItem('cartix_refresh_token');
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
