import auth from '@react-native-firebase/auth'
import firestore from '@react-native-firebase/firestore'

export const setUserOnlineStatus = async (isOnline: boolean) => {
  const uid = auth().currentUser?.uid
  if (!uid) return

  await firestore().collection('users').doc(uid).update({
    isOnline,
    lastSeen: firestore.FieldValue.serverTimestamp(),
  })
}
