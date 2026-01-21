import React, { useState } from 'react'
import { View, FlatList, StyleSheet } from 'react-native'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import { addMessage } from '../features/chat/chatSlice'
import MessageInput from '../components/messageInput'
import ChatBubble from '../components/chatBubble'

const ChatScreen = ({ route }: any) => {
  const { userId } = route.params
  const chatId = userId
  const dispatch = useAppDispatch()
  const messages = useAppSelector(state => state.chat.messages[chatId] || [])
  const currentUser = useAppSelector(state => state.auth.user)

  const handleSend = (text: string) => {
    dispatch(
      addMessage({
        chatId,
        message: {
          id: Date.now().toString(),
          senderId: currentUser!.uid,
          receiverId: userId,
          text,
          createdAt: Date.now(),
          status: 'sent',
        },
      })
    )
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={messages}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <ChatBubble message={item} isMe={item.senderId === currentUser?.uid} />
        )}
      />
      <MessageInput onSend={handleSend} />
    </View>
  )
}

export default ChatScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
})
