// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
// import API from '../api/api'

// export const loginUser = createAsyncThunk('auth/login', async ({ username, password }) => {
//   // Simple login: check users endpoint
//   const res = await API.get('/users', { params: { username, password } })
//   const users = res.data
//   if (users.length) return { username }
//   throw new Error('Invalid credentials')
// })

// const authSlice = createSlice({
//   name: 'auth',
//   initialState: { user: null, loading: false, error: null },
//   reducers: {
//     logout(state) {
//       state.user = null
//       state.error = null
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(loginUser.pending, (state) => { state.loading = true })
//       .addCase(loginUser.fulfilled, (state, action) => {
//         state.loading = false
//         state.user = action.payload.username
//         state.error = null
//       })
//       .addCase(loginUser.rejected, (state, action) => {
//         state.loading = false
//         state.error = action.error.message
//       })
//   },
// })

// export const { logout } = authSlice.actions
// export default authSlice.reducer


import { createSlice } from '@reduxjs/toolkit'

const initialState = { user: null }

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action) => { state.user = action.payload },
    logout: (state) => { state.user = null }
  }
})

export const { login, logout } = authSlice.actions
export default authSlice.reducer

