
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Product } from '../../types';

interface WishlistState {
  items: Product[];
}

const savedWishlist = localStorage.getItem('cartix_wishlist');
const initialState: WishlistState = {
  items: savedWishlist ? JSON.parse(savedWishlist) : [],
};

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    addWishlist: (state, action: PayloadAction<Product>) => {
      if (!state.items.some((item) => item._id === action.payload._id)) {
        state.items.push(action.payload);
      }
      localStorage.setItem('cartix_wishlist', JSON.stringify(state.items));
    },
    removeWishlist: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item._id !== action.payload);
      localStorage.setItem('cartix_wishlist', JSON.stringify(state.items));
    },
  },
});

export const { addWishlist, removeWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
