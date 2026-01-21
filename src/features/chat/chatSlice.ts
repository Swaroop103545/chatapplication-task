import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Message } from '../../types/models'

interface ChatState {
  messages: Record<string, Message[]>
  typingUsers: Record<string, boolean>
  activeChatId: string | null
}

const initialState: ChatState = {
  messages: {},
  typingUsers: {},
  activeChatId: null,
}

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    setActiveChat(state, action: PayloadAction<string>) {
      state.activeChatId = action.payload
    },

    addMessage(
      state,
      action: PayloadAction<{ chatId: string; message: Message }>
    ) {
      const { chatId, message } = action.payload
      if (!state.messages[chatId]) {
        state.messages[chatId] = []
      }
      state.messages[chatId].push(message)
    },

    updateMessageStatus(
      state,
      action: PayloadAction<{
        chatId: string
        messageId: string
        status: 'delivered' | 'seen'
      }>
    ) {
      const { chatId, messageId, status } = action.payload
      const msg = state.messages[chatId]?.find(m => m.id === messageId)
      if (msg) {
        msg.status = status
      }
    },

    setTypingStatus(
      state,
      action: PayloadAction<{ chatId: string; isTyping: boolean }>
    ) {
      state.typingUsers[action.payload.chatId] = action.payload.isTyping
    },

    clearChat(state) {
      state.messages = {}
      state.typingUsers = {}
      state.activeChatId = null
    },
  },
})

export const {
  setActiveChat,
  addMessage,
  updateMessageStatus,
  setTypingStatus,
  clearChat,
} = chatSlice.actions

export default chatSlice.reducer
