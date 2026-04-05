import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from '../../assets/config/axios.config';

export const login = createAsyncThunk(
  'auth/login',
  async ({ username, password }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post('/auth/login', { username, password });
      const data = response.data || {};
      const payload = data.data || data;
      const token = payload.token || payload.accessToken || payload.access_token || payload.jwt;
      const user = payload.user || payload.admin || null;
      if (!token) {
        const dataString = typeof data === 'object' ? JSON.stringify(data) : String(data);
        throw new Error(`No token returned from backend (${dataString})`);
      }
      localStorage.setItem('token', token);
      return { token, user };
    } catch (error) {
      console.error('Auth login error:', error);
      return rejectWithValue(error.response?.data?.message || error.message || 'Login failed');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    token: localStorage.getItem('token') || null,
    isLoading: false,
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      localStorage.removeItem('token');
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;