import React from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { Message } from '../types/models'

const ChatBubble = ({ message, isMe }: { message: Message; isMe: boolean }) => {
  return (
    <View
      style={[
        styles.bubble,
        isMe ? styles.myBubble : styles.otherBubble,
      ]}
    >
      <Text style={styles.text}>{message.text}</Text>
      <Text style={styles.status}>
        {message.status === 'sent' ? '✓' : '✓✓'}
      </Text>
    </View>
  )
}

export default ChatBubble

const styles = StyleSheet.create({
  bubble: {
    maxWidth: '75%',
    margin: 8,
    padding: 10,
    borderRadius: 8,
  },
  myBubble: {
    backgroundColor: '#DCF8C6',
    alignSelf: 'flex-end',
  },
  otherBubble: {
    backgroundColor: '#EEE',
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 15,
  },
  status: {
    fontSize: 10,
    alignSelf: 'flex-end',
    color: 'gray',
  },
})
