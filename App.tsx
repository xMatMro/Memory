
import { StyleSheet, Text, View, ImageBackground, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import Home from './Screens/Home';
import Game from './Screens/Game';
import { HeaderShownContext } from '@react-navigation/elements';
import Win from './Screens/Win';
import History from './Screens/History';

const Stack = createStackNavigator()


export default function App() {
  return (

    <NavigationContainer>
      {/* <SafeAreaView style={{ flex: 0, backgroundColor: '#021573', borderColor: 'transparent' }} edges={["top"]} />
      <SafeAreaView style={{ flex: 1, backgroundColor: '#01042d' }} edges={["left", "right", "bottom"]}> */}
      <StatusBar barStyle='light-content'></StatusBar>
      <ImageBackground source={require("./assets/memory_bg.png")} resizeMode="cover" style={{ flex: 1 }}>
        <Stack.Navigator id='Root' initialRouteName='Home' screenOptions={{ cardStyle: { backgroundColor: 'transparent' } }}>
          <Stack.Screen name='Home' component={Home} options={{
            title: 'Memory',
            headerStyle: {
              backgroundColor: '#021573',
              shadowOffset: {
                width: 0,
                height: 5
              },
              shadowColor: '#021573',
              shadowOpacity: 1,
              shadowRadius: 6,
              elevation: 15,
              borderBottomLeftRadius: 50,
              borderBottomRightRadius: 0,
            },
            headerTitleAlign: 'center',
            headerTitleStyle: {
              color: 'white',
              fontFamily: 'sans-serif-light'
            },
            headerShadowVisible: true,
            headerTintColor: 'white',
            headerBackgroundContainerStyle: {
              backgroundColor: 'transparent'
            }
          }} />
          <Stack.Screen name='Game' component={Game} options={{
            title: 'Memory :)',
            headerStyle: {
              backgroundColor: '#021573',
              shadowOffset: {
                width: 0,
                height: 5
              },
              shadowColor: '#021573',
              shadowOpacity: 1,
              shadowRadius: 5,
              elevation: 15,
              borderBottomLeftRadius: 0,
              borderBottomRightRadius: 50,
            },
            headerTitleAlign: 'center',
            headerTitleStyle: {
              color: 'white',
              fontFamily: 'sans-serif-light'
            },
            headerTintColor: 'white',
            headerBackgroundContainerStyle: {
              backgroundColor: 'transparent'
            }
          }} />
          <Stack.Screen name='Win' component={Win} options={{
            headerShown: false
          }} />
          <Stack.Screen name='History' component={History} options={{
            title: 'Historia',
            headerStyle: {
              backgroundColor: '#021573',
              shadowOffset: {
                width: 0,
                height: 5
              },
              shadowColor: '#021573',
              shadowOpacity: 1,
              shadowRadius: 6,
              elevation: 15,
              borderBottomLeftRadius: 0,
              borderBottomRightRadius: 0,
            },
            headerTitleAlign: 'center',
            headerTitleStyle: {
              color: 'white',
              fontFamily: 'sans-serif-light'
            },
            headerShadowVisible: true,
            headerTintColor: 'white',
            headerBackgroundContainerStyle: {
              backgroundColor: 'transparent'
            }
          }} />
        </Stack.Navigator>
      </ImageBackground>
      {/* </SafeAreaView> */}
    </NavigationContainer>


  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
