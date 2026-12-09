import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { Product } from '../../types';
import api from '../../services/api';
import dummy from '../../data/dummyProducts';

interface ProductState {
  items: Product[];
  featured: Product[];
  trending: Product[];
  bestSellers: Product[];
  categories: Array<{ _id: string; name: string; slug: string }>;
  status: 'idle' | 'loading' | 'failed';
  error?: string;
  page: number;
  pages: number;
}

const initialState: ProductState = {
  items: [],
  featured: [],
  trending: [],
  bestSellers: [],
  categories: [],
  status: 'idle',
  page: 1,
  pages: 1,
};

// Helper: try remote API, fall back to local dummy data
const tryOrFallback = async (fn: () => Promise<any>, fallback: any) => {
  try {
    const res = await fn();
    return res;
  } catch (err) {
    // fallback to local data
    return fallback;
  }
};

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (query: string) => {
    // Parse query params for client-side fallback filtering
    const params = new URLSearchParams(query?.startsWith('?') ? query : query ? `?${query}` : '');
    const page = parseInt(params.get('page') || '1', 10) || 1;
    const limit = parseInt(params.get('limit') || '12', 10) || 12;
    const category = params.get('category') || '';
    const brand = params.get('brand') || '';
    const search = (params.get('search') || '').toLowerCase();

    const result = await tryOrFallback(async () => {
      const response = await api.get(`/products${query}`);
      return response.data;
    }, null);

    if (result) return result;

    // Fallback: filter dummy products client-side
    let list = dummy.products as any[];
    if (category) list = list.filter((p) => p.category === category || p.category?.slug === category);
    if (brand) list = list.filter((p) => p.brand.toLowerCase().includes(brand.toLowerCase()));
    if (search) list = list.filter((p) => (p.title + ' ' + p.description).toLowerCase().includes(search));

    const total = list.length;
    const pages = Math.max(1, Math.ceil(total / limit));
    const start = (page - 1) * limit;
    const products = list.slice(start, start + limit);

    return { products, page, pages };
  }
);

export const fetchHighlights = createAsyncThunk('products/fetchHighlights', async () => {
  const result = await tryOrFallback(async () => {
    const response = await api.get('/products/highlights');
    return response.data;
  }, dummy.products.slice(0, 12));
  return result;
});

export const fetchTrending = createAsyncThunk('products/fetchTrending', async () => {
  const result = await tryOrFallback(async () => {
    const response = await api.get('/products/trending');
    return response.data;
  }, dummy.products.slice(12, 36));
  return result;
});

export const fetchBestSellers = createAsyncThunk('products/fetchBestSellers', async () => {
  const result = await tryOrFallback(async () => {
    const response = await api.get('/products/best-sellers');
    return response.data;
  }, dummy.products.slice(36, 60));
  return result;
});

export const fetchCategories = createAsyncThunk('products/fetchCategories', async () => {
  const result = await tryOrFallback(async () => {
    const response = await api.get('/categories');
    return response.data;
  }, dummy.categories);
  return result;
});

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'idle';
        state.items = action.payload.products;
        state.page = action.payload.page || 1;
        state.pages = action.payload.pages || 1;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(fetchHighlights.fulfilled, (state, action) => {
        state.featured = action.payload;
      })
      .addCase(fetchTrending.fulfilled, (state, action) => {
        state.trending = action.payload;
      })
      .addCase(fetchBestSellers.fulfilled, (state, action) => {
        state.bestSellers = action.payload;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
      });
  },
});

export default productSlice.reducer;
