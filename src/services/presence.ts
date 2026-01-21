import { AppState } from 'react-native'
import { setUserOnlineStatus } from './setUserOnlineStatus'

let currentState = AppState.currentState

export const registerAppStateListener = () => {
  AppState.addEventListener('change', nextState => {
    if (currentState.match(/inactive|background/) && nextState === 'active') {
      // 🟢 App came to foreground
      setUserOnlineStatus(true)
    } else if (nextState.match(/inactive|background/)) {
      // 🔴 App went to background
      setUserOnlineStatus(false)
    }
    currentState = nextState
  })
}
