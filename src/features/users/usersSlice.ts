import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface ChatUser {
  uid: string
  name: string
  photoURL: string
  isOnline: boolean
  lastSeen: number
}

interface UsersState {
  users: ChatUser[]
  loading: boolean
}

const initialState: UsersState = {
  users: [],
  loading: false,
}

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    fetchUsersStart(state) {
      state.loading = true
    },
    fetchUsersSuccess(state, action: PayloadAction<ChatUser[]>) {
      state.users = action.payload
      state.loading = false
    },
    updateUserPresence(
      state,
      action: PayloadAction<{ userId: string; isOnline: boolean; lastSeen?: number }>
    ) {
      const user = state.users.find(u => u.uid === action.payload.userId)
      if (user) {
        user.isOnline = action.payload.isOnline
        if (action.payload.lastSeen) {
          user.lastSeen = action.payload.lastSeen
        }
      }
    },
    clearUsers(state) {
      state.users = []
    },
  },
})

export const {
  fetchUsersStart,
  fetchUsersSuccess,
  updateUserPresence,
  clearUsers,
} = usersSlice.actions

export default usersSlice.reducer
