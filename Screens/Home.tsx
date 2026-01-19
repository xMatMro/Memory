import { View, Text, StyleSheet, TouchableOpacity, ImageBackground } from 'react-native'
import React, { useState, version } from 'react'
import { RadioButton } from 'react-native-paper'
import DropDownPicker from 'react-native-dropdown-picker';
import Nav from '../components/Nav';
import Layout from '../components/Layout';

const Home = ({ navigation }) => {

  const [mode, setMode] = useState('1')
  const [motive, setMotive] = useState(1)
  const [open, setOpen] = useState(false)
  const [items, setItems] = useState([
    { label: 'Agata Meble', value: 1 },
    { label: 'ATLA', value: 2 },
    { label: 'Nauczyciele ZSŁ', value: 3 }
  ])

  return (
    <Layout navigation={navigation}>

      <View style={styles.container}>
        <View style={{ borderColor: 'white', borderStyle: 'solid', borderWidth: 2, width: '90%', borderRadius: 20, padding: 10, margin: 10, backgroundColor: 'rgba(0,0,0,0.3)' }}>
          <Text style={{ color: 'white', textAlign: 'center', fontSize: 17, fontFamily: 'sans-serif-light' }}>Wybierz poziom trudności</Text>
          <RadioButton.Group value={mode} onValueChange={value => setMode(value)}>
            <RadioButton.Item label='Łatwy' value='1' color='#0040adff' rippleColor='cyan' labelStyle={{ color: 'white' }} style={styles.input} />
            <RadioButton.Item label='Trudny' value='2' color='#0040adff' rippleColor='cyan' labelStyle={{ color: 'white' }} style={styles.input} />
          </RadioButton.Group>
          <Text style={{ color: 'white', textAlign: 'center', fontSize: 17, fontFamily: 'sans-serif-light', margin: 15 }}>Wybierz motyw kart</Text>
          {/* <View style={{borderRadius:15,overflow:'hidden'}}>
          <Picker selectedValue={motive} onValueChange={(itemValue) => { setMotive(itemValue) }} mode='dropdown' dropdownIconColor='white' style={{ backgroundColor: 'rgba(26, 26, 26,0.7)', borderRadius: 20 }}>
            <Picker.Item label='Agata Meble' value={1} color='white' style={{ backgroundColor: '#1a1a1a', fontFamily: 'sans-serif-light' }} />
            <Picker.Item label='ATLA' value={2} color='white' style={{ backgroundColor: '#1a1a1a', fontFamily: 'sans-serif-light' }} />
          </Picker>
        </View> */}
          <DropDownPicker
            ArrowDownIconComponent={() => (
              <Text style={{ color: 'white' }}>▼</Text>
            )}
            ArrowUpIconComponent={() => (
              <Text style={{ color: 'white' }}>▲</Text>
            )}
            TickIconComponent={() => (
              <Text style={{ color: 'white' }}>✔</Text>
            )}
            open={open}
            value={motive}
            items={items}
            setOpen={setOpen}
            setValue={setMotive}
            setItems={setItems}
            theme="DARK"
            showArrowIcon={true}
            showTickIcon={true}
            style={{
              backgroundColor: '#1a1a1a7c',
              borderColor: '#0143d7',
              borderRadius: 10,
            }}
            dropDownContainerStyle={{
              backgroundColor: '#1a1a1a7c',
              borderColor: '#0143d7',
              borderTopColor: 'transparent'
            }}
            textStyle={{
              color: 'white',
              fontFamily: 'sans-serif-light',
            }}
          />

          <View style={{ width: '100%', flex: 0, justifyContent: 'center', alignItems: 'center', padding: 10 }}>
            <TouchableOpacity onPress={() => navigation.navigate('Game', {
              mode: mode,
              motive: motive
            })} style={{ backgroundColor: '#0143d7', padding: 15, borderRadius: 50, width: 105 }}>
              <Text style={{ color: 'white', textAlign: 'center', fontSize: 15 }}>Start</Text>
            </TouchableOpacity>
          </View>

        </View>

      </View>
    </Layout>

  )
}

export default Home

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0)',
    justifyContent: 'center',
    alignItems: 'center',
    color: 'white'
  },
  input: {
    borderBottomColor: 'white',
    borderBottomWidth: 1,
    color: 'white'
  }
})