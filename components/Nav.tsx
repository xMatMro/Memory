import { View, Text,Touchable ,StyleSheet, TouchableOpacity} from 'react-native'
import React from 'react'

const Nav = ({navigation}:{navigation:any}) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={()=>navigation.navigate('Home')} style={styles.link}><Text>Home</Text></TouchableOpacity>
      <TouchableOpacity onPress={()=>navigation.navigate('History')} style={styles.link}><Text>Historia</Text></TouchableOpacity>
    </View>
  )
}

export default Nav

const styles = StyleSheet.create({
    container:{
        borderRadius:50,
        backgroundColor:'#fff',
        position:'absolute',
        bottom:15,
        flex:1,
        flexDirection:'row',
        justifyContent:'center',
        alignItems:'center'
    },
    link:{
        padding:10,

    }
})