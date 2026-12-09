
import { createSlice } from '@reduxjs/toolkit';

interface UIState {
  mode: 'light' | 'dark';
}

const savedMode = localStorage.getItem('cartix_theme') as 'light' | 'dark' | null;

const initialState: UIState = {
  mode: savedMode || 'light',
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.mode = state.mode === 'light' ? 'dark' : 'light';
      localStorage.setItem('cartix_theme', state.mode);
      document.documentElement.classList.toggle('dark', state.mode === 'dark');
    },
  },
});

export const { toggleTheme } = uiSlice.actions;
export default uiSlice.reducer;
