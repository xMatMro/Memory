import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native'
import React, { useEffect, useState } from 'react'
import { tiles, tiles_02, tiles_03 } from '../utils/tiles'
import { blockProps } from '../utils/interfaces'

const Block = ({ name, visibility, onPress, show, disabled, motive }: blockProps) => {

    const icon = show ? motive == 1 ? tiles[name] : motive == 2 ? tiles_02[name] : tiles_03[name] : require('../assets/lucky_box.png')
    // const [shown, setShown] = useState(false)
    // const [icon, setIcon] = useState(require('../assets/lucky_box.png'))
    // useEffect(() => {
    //     setIcon(shown ? tiles[name] : require('../assets/lucky_box.png'))
    // }, [shown])

    const handlePress = () => {
        // setShown(!shown)
        onPress()
    }
    if (visibility) {
        return (
            <TouchableOpacity style={{ width: '20%', aspectRatio: 1 }} onPress={_ => handlePress()} disabled={disabled}>
                <Image source={icon} style={[styles.image, { borderRadius: show ? 10 : 0 }]} resizeMode='cover'></Image>
            </TouchableOpacity>
        )
    }
    else {
        return (
            <View style={{ width: '20%', aspectRatio: 1 }}>
                <Image source={require('../assets/lucky_box.png')} style={styles.image} tintColor='#aaaaaa' />
            </View>

        )
    }
}

export default Block

const styles = StyleSheet.create({
    block: {
        width: '20%',
        aspectRatio: 1,
        backgroundColor: '#00ffff'
    },
    image: {
        flex: 1,
        width: '100%',
        aspectRatio: 1,
        backgroundColor: 'transparent',
    }
})