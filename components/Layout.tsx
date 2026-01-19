import { View, StyleSheet } from 'react-native'
import React from 'react'
import Nav from './Nav'

const Layout = ({ children, navigation }) => {
  return (
    <View style={{ flex: 1 }}>
      {children}
      <Nav navigation={navigation} />
    </View>
  )
}

export default Layout
