import { StyleSheet, Text, View, ImageBackground, TouchableOpacity } from 'react-native'
import React, { useEffect } from 'react'
import { getHistory, addHistory } from '../storage/history'

const Win = ({ navigation, route }) => {
    const items = route.params
    const mode = items.mode === 1 ? 'easy' : 'hard'
    let motive

    switch (items.motive) {
        case 1: motive = 'Agata Meble'; break;
        case 2: motive = 'ATLA'; break;
        case 3: motive = 'Nauczyciele ZSŁ'; break;
        default: motive = 'Agata Meble'
    }

    const moves = items.moves
    const date = new Date(items.data)

    useEffect(() => {
        const save = async () => {
            const data = await getHistory()
            if (data) {
                const idx = data.length > 0 ? data[data.length - 1].index : 1
                const newItem = {
                    day: date.toLocaleDateString(),
                    hour: date.toLocaleTimeString(),
                    mode: mode,
                    motive: motive,
                    moves: moves,
                    index: idx
                }

                await addHistory(newItem)
            }
        }


        save()
    }, [])



    return (
        <ImageBackground source={require('../assets/memory_bg_green.png')} style={styles.container}>
            <ImageBackground source={require('../assets/confetti.gif')} style={styles.confetti}>
                <View style={styles.content}>
                    <View style={styles.textBox}>
                        <Text style={styles.text}>Gratulacje!!! Wygrałeś!!!</Text>
                    </View>
                    <TouchableOpacity onPress={() => navigation.reset({
                        index: 0,
                        routes: [{ name: 'Home' }],
                    })}
                        style={styles.button}>
                        <Text style={{ color: 'white', textAlign: 'center' }}>Zagraj ponownie</Text>
                    </TouchableOpacity>
                </View>
            </ImageBackground>
        </ImageBackground>
    )
}

export default Win

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#1a1a1a', justifyContent: 'center', alignItems: 'center' },
    confetti: { flex: 1, backgroundColor: 'transparent', justifyContent: 'center', alignItems: 'center', width: '100%' },
    content: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 30 },
    text: { color: 'white', textAlign: 'center', fontSize: 17, fontFamily: 'sans-serif-light' },
    textBox: {
        backgroundColor: '#1a1a1a',
        shadowColor: '#00ff99',
        shadowOffset: { width: 0, height: 3 },
        shadowRadius: 10,
        shadowOpacity: 1,
        elevation: 10,
        justifyContent: 'center',
        width: 300,
        height: 50,
        borderRadius: 10
    },
    button: { backgroundColor: '#00d27eff', padding: 10, borderRadius: 10, width: 150 }
})