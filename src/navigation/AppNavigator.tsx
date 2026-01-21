import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { useAppSelector } from '../app/hooks'
import LoginScreen from '../screens/LoginScreen'
import UsersScreen from '../screens/usersScreen'
import ChatScreen from '../screens/ChatScreen'

const Stack = createNativeStackNavigator()

const AppNavigator = () => {
  const isAuthenticated = useAppSelector(
    state => state.auth.isAuthenticated
  )

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {!isAuthenticated ? (
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{ headerShown: false }}
          />
        ) : (
          <>
            <Stack.Screen name="Users" component={UsersScreen} />
            <Stack.Screen name="Chat" component={ChatScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  )
}

export default AppNavigator
