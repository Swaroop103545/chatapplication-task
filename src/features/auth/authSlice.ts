import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface User {
  uid: string
  name: string
  email: string
  photoURL: string
  fcmToken: string
  isOnline: boolean
  lastSeen: number | null
}

interface AuthState {
  user: User | null
  loading: boolean
  isAuthenticated: boolean
}

const initialState: AuthState = {
  user: null,
  loading: false,
  isAuthenticated: false,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    authStart(state) {
      state.loading = true
    },
    authSuccess(state, action: PayloadAction<User>) {
      state.user = action.payload
      state.loading = false
      state.isAuthenticated = true
    },
    authFailure(state) {
      state.loading = false
      state.isAuthenticated = false
    },
    updateOnlineStatus(state, action: PayloadAction<boolean>) {
      if (state.user) {
        state.user.isOnline = action.payload
      }
    },
    updateFCMToken(state, action: PayloadAction<string>) {
      if (state.user) {
        state.user.fcmToken = action.payload
      }
    },
    logout(state) {
      state.user = null
      state.isAuthenticated = false
      state.loading = false
    },
  },
})

export const {
  authStart,
  authSuccess,
  authFailure,
  updateOnlineStatus,
  updateFCMToken,
  logout,
} = authSlice.actions

export default authSlice.reducer
