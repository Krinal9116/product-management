import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

const API = 'http://localhost:5000/products'

export const fetchProducts = createAsyncThunk('products/fetch', async () => {
  const res = await axios.get(API)
  return res.data
})

export const addProduct = createAsyncThunk('products/add', async (product) => {
  const res = await axios.post(API, product)
  return res.data
})

export const updateProduct = createAsyncThunk('products/update', async (product) => {
  const res = await axios.put(`${API}/${product.id}`, product)
  return res.data
})

export const deleteProduct = createAsyncThunk('products/delete', async (id) => {
  await axios.delete(`${API}/${id}`)
  return id
})

const productSlice = createSlice({
  name: 'products',
  initialState: { items: [], loading: false },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (s) => { s.loading = true })
      .addCase(fetchProducts.fulfilled, (s, a) => { s.loading = false; s.items = a.payload })
      .addCase(addProduct.fulfilled, (s, a) => { s.items.push(a.payload) })
      .addCase(updateProduct.fulfilled, (s, a) => {
        const idx = s.items.findIndex(p => p.id === a.payload.id)
        if(idx!==-1) s.items[idx] = a.payload
      })
      .addCase(deleteProduct.fulfilled, (s, a) => {
        s.items = s.items.filter(p => p.id !== a)
      })
  }
})

export default productSlice.reducer
