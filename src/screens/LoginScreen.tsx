// import React from 'react'
// import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native'
// import { useAppDispatch } from '../app/hooks'
// import { authStart, authSuccess } from '../features/auth/authSlice'

// const MOCK_USER = {
//   uid: '123',
//   name: 'Swaroop',
//   email: 'swaroop@gmail.com',
//   photoURL: 'https://i.pravatar.cc/150',
//   fcmToken: 'mock-token',
//   isOnline: true,
//   lastSeen: Date.now(),
// }

// const LoginScreen = () => {
//   const dispatch = useAppDispatch()

//   const handleLogin = async () => {
//     dispatch(authStart())

//     // 🔐 Replace with Firebase Google/Facebook login
//     setTimeout(() => {
//       dispatch(authSuccess(MOCK_USER))
//     }, 1000)
//   }

//   return (
//     <View style={styles.container}>
//       <Image
//         source={{ uri: 'https://cdn-icons-png.flaticon.com/512/733/733585.png' }}
//         style={styles.logo}
//       />

//       <Text style={styles.title}>Welcome to ChatApp</Text>

//       <TouchableOpacity style={styles.button} onPress={handleLogin}>
//         <Text style={styles.buttonText}>Login with Google</Text>
//       </TouchableOpacity>
//     </View>
//   )
// }

// export default LoginScreen

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 24,
//   },
//   logo: {
//     width: 80,
//     height: 80,
//     marginBottom: 20,
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: '600',
//     marginBottom: 30,
//   },
//   button: {
//     backgroundColor: '#4285F4',
//     paddingVertical: 14,
//     paddingHorizontal: 40,
//     borderRadius: 8,
//   },
//   buttonText: {
//     color: '#fff',
//     fontSize: 16,
//     fontWeight: '500',
//   },
// })


import React from 'react'
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import { useAppDispatch } from '../app/hooks'
import {
  authStart,
  authSuccess,
  authFailure,
} from '../features/auth/authSlice'
import {
  signInWithGoogle,
  signInWithFacebook,
  saveUserToFirestore,
} from '../features/auth/authServicce'
import messaging from '@react-native-firebase/messaging'

const LoginScreen = () => {
  const dispatch = useAppDispatch()

  const handleGoogleLogin = async () => {
    try {
      dispatch(authStart())
      const result = await signInWithGoogle()
      const user = result.user
      const fcmToken = await messaging().getToken()

      await saveUserToFirestore(user, fcmToken)

      dispatch(
        authSuccess({
          uid: user.uid,
          name: user.displayName!,
          email: user.email!,
          photoURL: user.photoURL!,
          fcmToken,
          isOnline: true,
          lastSeen: Date.now(),
        })
      )
    } catch (e) {
      dispatch(authFailure())
      console.error(e)
    }
  }

  const handleFacebookLogin = async () => {
    try {
      dispatch(authStart())
      const result = await signInWithFacebook()
      const user = result.user
      const fcmToken = await messaging().getToken()

      await saveUserToFirestore(user, fcmToken)

      dispatch(
        authSuccess({
          uid: user.uid,
          name: user.displayName!,
          email: user.email!,
          photoURL: user.photoURL!,
          fcmToken,
          isOnline: true,
          lastSeen: Date.now(),
        })
      )
    } catch (e) {
      dispatch(authFailure())
      console.error(e)
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to ChatApp</Text>

      <TouchableOpacity style={styles.googleBtn} onPress={handleGoogleLogin}>
        <Text style={styles.btnText}>Sign in with Google</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.fbBtn} onPress={handleFacebookLogin}>
        <Text style={styles.btnText}>Sign in with Facebook</Text>
      </TouchableOpacity>
    </View>
  )
}

export default LoginScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 22,
    textAlign: 'center',
    marginBottom: 30,
  },
  googleBtn: {
    backgroundColor: '#4285F4',
    padding: 14,
    borderRadius: 8,
    marginBottom: 12,
  },
  fbBtn: {
    backgroundColor: '#1877F2',
    padding: 14,
    borderRadius: 8,
  },
  btnText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '600',
  },
})
