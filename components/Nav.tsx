import { View, StyleSheet, TouchableOpacity, Animated, LayoutAnimation, Platform, UIManager } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import IonIcon from 'react-native-vector-icons/Ionicons'
import MaterialIcon from 'react-native-vector-icons/MaterialIcons'
import { useRoute } from '@react-navigation/native'

if (Platform.OS === 'android') {
  UIManager.setLayoutAnimationEnabledExperimental?.(true)
}

const tabs = ['Home', 'History', 'Add']

const Nav = ({ navigation }: { navigation: any }) => {
  const route = useRoute()
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const index = tabs.indexOf(route.name)
    if (index !== -1) {
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut)
      setActiveIndex(index)
    }
  }, [route.name])

  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        
        {/* Sliding indicator */}
        <View
          style={[
            styles.indicator,
            { left: activeIndex * 60 }
          ]}
        />

        <TouchableOpacity style={styles.link} onPress={() => navigation.navigate('Home')}>
          <IonIcon name="home" size={24} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.link} onPress={() => navigation.navigate('History')}>
          <MaterialIcon name="history" size={24} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.link} onPress={() => navigation.navigate('Add')}>
          <MaterialIcon name="add" size={24} color="#fff" />
        </TouchableOpacity>

      </View>
    </View>
  )
}

export default Nav

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    bottom: 25,
    width: '100%',
    alignItems: 'center',
  },
  container: {
    width: 180,
    height: 50,
    backgroundColor: '#01042d',
    borderRadius: 30,
    flexDirection: 'row',
    overflow: 'hidden',
    elevation: 6,
  },
  link: {
    width: 60,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
  },
  indicator: {
    position: 'absolute',
    width: 60,
    height: 50,
    backgroundColor: '#0143d7',
    borderRadius: 30,
    zIndex: 1,
  },
})
