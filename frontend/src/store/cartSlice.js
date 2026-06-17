import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../utils/api';

const getSessionId = () => {
  let id = localStorage.getItem('sessionId');
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem('sessionId', id);
  }
  return id;
};

export const fetchCart = createAsyncThunk('cart/fetch', async () => {
  const { data } = await api.get('/cart', { params: { sessionId: getSessionId() } });
  return data.cart;
});

export const addToCart = createAsyncThunk('cart/add', async (item) => {
  const { data } = await api.post('/cart/add', { ...item, sessionId: getSessionId() });
  return data.cart;
});

export const updateCartItem = createAsyncThunk('cart/update', async ({ itemId, quantity }) => {
  const { data } = await api.put(`/cart/item/${itemId}`, { quantity, sessionId: getSessionId() });
  return data.cart;
});

export const removeFromCart = createAsyncThunk('cart/remove', async (itemId) => {
  const { data } = await api.delete(`/cart/item/${itemId}`, { params: { sessionId: getSessionId() } });
  return data.cart;
});

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [], coupon: null, loading: false },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.items = action.payload?.items || [];
        state.coupon = action.payload?.coupon;
        state.loading = false;
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.items = action.payload?.items || [];
      })
      .addCase(updateCartItem.fulfilled, (state, action) => {
        state.items = action.payload?.items || [];
      })
      .addCase(removeFromCart.fulfilled, (state, action) => {
        state.items = action.payload?.items || [];
      });
  },
});

export const selectCartCount = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0);

export const selectCartTotal = (state) =>
  state.cart.items.reduce((sum, item) => sum + (item.price || item.product?.price || 0) * item.quantity, 0);

export default cartSlice.reducer;
