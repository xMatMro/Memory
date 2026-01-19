import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { historyItem } from '../utils/interfaces'

const HistoryItem = ({ day, hour, mode, motive, moves, index }: historyItem) => {

  function capitalizeFirstLetter(string) {
    return String(string).charAt(0).toUpperCase() + String(string).slice(1);
  }
  const modeUpeerCased = capitalizeFirstLetter(mode)
  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <Text style={styles.text}>Dzień: </Text>
        <Text style={styles.text}>Godzina: </Text>
        <Text style={styles.text}>Tryb: </Text>
        <Text style={styles.text}>Motyw:</Text>
        <Text style={styles.text}>Ilość ruchów:</Text>
      </View>
      <View>
              <Text style={styles.text}>{day}</Text>
      <Text style={styles.text}>{hour}</Text>
      <Text style={styles.text}>{modeUpeerCased}</Text>
      <Text style={styles.text}>{motive}</Text>
      <Text style={styles.text}>{moves}</Text>
      </View>

    </View>
  )
}

export default HistoryItem

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0143d7',
    padding: 10,
    borderRadius: 20,
    flexDirection:'row',
    width:200
  },
  text: {
    color: '#fff'
  },
  left:{
    flex:1,
    flexDirection:'column',
    justifyContent:'center',
    alignItems:'flex-end'
  }
})