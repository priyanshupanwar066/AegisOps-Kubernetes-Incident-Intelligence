
import api from './api';

export const getProducts = (query = '') => api.get(`/products${query}`);
export const getHighlights = () => api.get('/products/highlights');
export const getTrending = () => api.get('/products/trending');
export const getBestSellers = () => api.get('/products/best-sellers');
export const getCategories = () => api.get('/categories');
export const getProduct = (id: string) => api.get(`/products/${id}`);
