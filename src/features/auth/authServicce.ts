// // authService.ts
// import { doc, setDoc, serverTimestamp } from 'firebase/firestore'
// import { db } from '../../services/firebase'

// export const saveUserToFirestore = async (user: any, fcmToken: string) => {
//   await setDoc(doc(db, 'users', user.uid), {
//     uid: user.uid,
//     name: user.displayName,
//     email: user.email,
//     photoURL: user.photoURL,
//     fcmToken,
//     isOnline: true,
//     lastSeen: serverTimestamp(),
//   }, { merge: true })
// }


import auth from '@react-native-firebase/auth'
import { GoogleSignin } from '@react-native-google-signin/google-signin'
import { LoginManager, AccessToken } from 'react-native-fbsdk-next'
import firestore from '@react-native-firebase/firestore'

/* ------------------ GOOGLE LOGIN ------------------ */
export const signInWithGoogle = async () => {
  await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true })
  const { idToken } = await GoogleSignin.signIn()
  const googleCredential = auth.GoogleAuthProvider.credential(idToken)
  return auth().signInWithCredential(googleCredential)
}

/* ------------------ FACEBOOK LOGIN ------------------ */
export const signInWithFacebook = async () => {
  const result = await LoginManager.logInWithPermissions(['public_profile', 'email'])
  if (result.isCancelled) {
    throw new Error('Facebook login cancelled')
  }

  const data = await AccessToken.getCurrentAccessToken()
  if (!data) {
    throw new Error('Failed to get access token')
  }

  const facebookCredential = auth.FacebookAuthProvider.credential(
    data.accessToken
  )

  return auth().signInWithCredential(facebookCredential)
}

/* ------------------ SAVE USER ------------------ */
export const saveUserToFirestore = async (user: any, fcmToken: string) => {
  await firestore().collection('users').doc(user.uid).set(
    {
      uid: user.uid,
      name: user.displayName,
      email: user.email,
      photoURL: user.photoURL,
      fcmToken,
      isOnline: true,
      lastSeen: firestore.FieldValue.serverTimestamp(),
    },
    { merge: true }
  )
}
