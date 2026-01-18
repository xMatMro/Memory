import AsyncStorage from '@react-native-async-storage/async-storage'

const KEY = 'GAME_HISTORY'

export const getHistory = async () => {
  try {
    const json = await AsyncStorage.getItem(KEY)
    return json ? JSON.parse(json) : []
  } catch (e) {
    console.error('Błąd odczytu historii', e)
    return []
  }
}

export const addHistory = async (item) => {
  try {
    const history = await getHistory()
    history.push(item)
    await AsyncStorage.setItem(KEY, JSON.stringify(history))
  } catch (e) {
    console.error('Błąd zapisu historii', e)
  }
}

export const clearHistory = async () => {
  await AsyncStorage.removeItem(KEY)
}
