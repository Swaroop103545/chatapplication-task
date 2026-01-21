import React from 'react'
import { View, FlatList, TouchableOpacity, Text, Image, StyleSheet } from 'react-native'
import { useAppSelector } from '../app/hooks'
import { useNavigation } from '@react-navigation/native'

const UsersScreen = () => {
  const users = useAppSelector(state => state.users.users)
  const navigation = useNavigation<any>()

  return (
    <FlatList
      data={users}
      keyExtractor={item => item.uid}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={styles.userItem}
          onPress={() =>
            navigation.navigate('Chat', { userId: item.uid, name: item.name })
          }
        >
          <Image source={{ uri: item.photoURL }} style={styles.avatar} />

          <View>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.status}>
              {item.isOnline ? 'Online' : 'Offline'}
            </Text>
          </View>
        </TouchableOpacity>
      )}
    />
  )
}

export default UsersScreen

const styles = StyleSheet.create({
  userItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: '500',
  },
  status: {
    fontSize: 12,
    color: 'gray',
  },
})
