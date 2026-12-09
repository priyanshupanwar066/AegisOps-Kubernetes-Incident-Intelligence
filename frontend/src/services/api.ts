
import axios from 'axios';

const getStoredAuth = () => {
  const user = localStorage.getItem('cartix_user');
  const accessToken = localStorage.getItem('cartix_access_token');
  const refreshToken = localStorage.getItem('cartix_refresh_token');
  return {
    user: user ? JSON.parse(user) : null,
    accessToken,
    refreshToken,
  };
};

let store: any;
const getStore = async () => {
  if (!store) {
    const module = await import('../store');
    store = module.default;
  }
  return store;
};

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const { accessToken } = getStoredAuth();
  if (accessToken && config.headers) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config as any;
    if (error.response?.status === 401 && !originalRequest?._retry) {
      originalRequest._retry = true;
      const { refreshToken } = getStoredAuth();
      if (refreshToken) {
        try {
          const refreshResponse = await axios.post(`${import.meta.env.VITE_API_URL || '/api'}/auth/refresh-token`, {
            refreshToken,
          });
          const currentStore = await getStore();
          const authSlice = await import('../store/slices/authSlice');
          currentStore.dispatch(
            authSlice.setCredentials({
              user: currentStore.getState().auth.user,
              accessToken: refreshResponse.data.accessToken,
              refreshToken: refreshResponse.data.refreshToken,
            })
          );
          originalRequest.headers = originalRequest.headers || {};
          originalRequest.headers.Authorization = `Bearer ${refreshResponse.data.accessToken}`;
          return api(originalRequest);
        } catch {
          const currentStore = await getStore();
          const authSlice = await import('../store/slices/authSlice');
          currentStore.dispatch(authSlice.logout());
        }
      }
    }
    return Promise.reject(error);
  }
);

export default api;
