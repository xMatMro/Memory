import { View, Text, StyleSheet } from 'react-native'
import React, { useEffect, useMemo, useState } from 'react'
import Block from '../components/Block'
import names from '../assets/tiles/names.json'
import names_02 from '../assets/tiles_02/names_02.json'
import names_03 from '../assets/tiles_03/names_03.json'

const Game = ({ navigation, route }) => {

  const item = route.params
  const mode = item.mode
  const motive = item.motive
  const rows = mode == 1 ? 5 : 7
  const [moves, setMoves] = useState(0)
  function shuffleArray(array) {
    let shuffledArray = []
    let usedIndexes = []

    let i = 0
    while (i < array.length) {
      let randomNum = Math.floor(Math.random() * array.length)
      if (!usedIndexes.includes(randomNum)) {
        shuffledArray.push(array[randomNum])
        usedIndexes.push(randomNum)
        i++
      }
    }
    return shuffledArray
  }
  const finalTab = useMemo(() => {
    // let toShuffle = motive==1?shuffleArray(names):shuffleArray(names_02)
    let toShuffle
    switch(motive){
      case 1:
        toShuffle = shuffleArray(names);
        break;
      case 2:
        toShuffle = shuffleArray(names_02);
        break;
      case 3:
        toShuffle = shuffleArray(names_03);
        break;
      default:
        toShuffle = shuffleArray(names);
    }

    const finalTab = Array(4 * rows).fill(null).map((_, idx) => {
      if (idx < 2 * rows) {
        return toShuffle[idx]
      }
      else {
        return toShuffle[idx - 2 * rows]
      }
    })

    return shuffleArray(finalTab)
  }, [])



  const [first, setFirst] = useState(null)
  const [pairs, setPairs] = useState(0)
  const [notVisible, setNotVisible] = useState([])
  const [reveal, setReveal] = useState([])
  const [disabled,setDisabled] = useState(false)

  const images = finalTab.map((ele, idx) => {
    return <Block key={idx} name={ele} visibility={notVisible.includes(idx) ? false : true} onPress={() => check(idx)} show={reveal.includes(idx)} disabled={disabled} motive={motive}></Block>
  })

  const check = (id: number): void => {
    
    if (!reveal.includes(id)) {
      
      setReveal(prev => [...prev, id])
      if (first == null) {
        setFirst(id)
        return
      }
      setDisabled(true)
      if (finalTab[id] == finalTab[first]) {
        setTimeout(() => {
          setPairs(pairs + 1)
          setNotVisible(prev => {
            return [...prev, id, first]
          })
        }, 500)


      }
      setMoves(moves + 1)
      setTimeout(() => {
        setFirst(null)

        setReveal([])
        setDisabled(false)
      }, 1000)

    }
  }

  useEffect(() => {
    if (pairs == 2 * rows) {
      let data = new Date()
      navigation.navigate('Win',{
        mode:mode,
        motive:motive,
        moves:moves,
        data:data
      })
    }
  }, [pairs])

  return (
    <View style={styles.container}>
      <View style={styles.movesBox}>
        <Text style={{ color: 'white' }}>Liczba ruchów: {moves}</Text>
      </View>
      
      <View style={styles.gridBox}>
        {images}
      </View>
    </View>
  )
}

export default Game

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    paddingTop: 20
  },
  gridBox: {
    flex: 1,
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    flexDirection: 'row'
  },
  movesBox:{
    flex:0,
    justifyContent:'center',
    alignItems:'center',
    padding:10,
    borderWidth:2,
    borderColor:'white',
    borderStyle:'solid',
    margin:10,
    borderRadius:10
  }
})