import { View, Text } from 'react-native'
import React from 'react'
import { historyItem } from '../utils/interfaces'

const HistoryItem = ({day,hour,mode,motive,moves}:historyItem) => {
  return (
    <View>
      <Text>HistoryItem</Text>
    </View>
  )
}

export default HistoryItem