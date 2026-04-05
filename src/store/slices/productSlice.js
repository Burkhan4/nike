import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from '../../assets/config/axios.config';

export const createProduct = createAsyncThunk(
  'products/createProduct',
  async (productData, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      formData.append('name', productData.name);
      formData.append('category', productData.category);
      formData.append('price', productData.price);
      formData.append('description', productData.description);
      formData.append('stock', productData.stock);
      formData.append('rating', productData.rating);
      if (productData.image) {
        formData.append('image', productData.image);
      }
      const response = await axiosInstance.post('/products', formData);
      return response.data;
    } catch (error) {
      const message =
        error.response?.data?.message ||
        JSON.stringify(error.response?.data) ||
        error.message ||
        'Failed to create product';
      return rejectWithValue(message);
    }
  }
);

const productSlice = createSlice({
  name: 'products',
  initialState: {
    products: [],
    isLoading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createProduct.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.isLoading = false;
        state.products.push(action.payload);
      })
      .addCase(createProduct.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export default productSlice.reducer;