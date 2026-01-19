import { View, StyleSheet, FlatList, TouchableOpacity, Text } from 'react-native'
import React, { useEffect, useState, useCallback } from 'react'
import HistoryItem from '../components/HistoryItem'
import { getHistory, clearHistory } from '../storage/history'
import { useFocusEffect } from '@react-navigation/native'
import Nav from '../components/Nav';
import MaterialIcon from 'react-native-vector-icons/MaterialIcons'
import Layout from '../components/Layout'

const History = ({ navigation }) => {
    const [data, setData] = useState([])

    useFocusEffect(
        useCallback(() => {
            const load = async () => {
                const data = await getHistory()
                setData(data)
            }
            load()
        }, [])
    )
    const clearButton = async () => {
        await clearHistory()
        const load = async () => {
            const data = await getHistory()
            setData(data)
        }
        load()
    }
    return (
        <Layout navigation={navigation}>

            <View style={styles.container}>
                <TouchableOpacity onPress={() => clearButton()} style={styles.deleteButton}><MaterialIcon name='delete' size={25} color='#000' /></TouchableOpacity>
                <FlatList

                    data={data}
                    renderItem={({ item }) => <HistoryItem key={item.index} day={item.day} hour={item.hour} mode={item.mode} motive={item.motive} moves={item.moves} index={item.index} />}
                    keyExtractor={item => item}
                />

            </View>
        </Layout>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    deleteButton: {
        position: 'absolute',
        top: 15,
        right: 15,
        borderRadius: 100,
        padding: 10,
        backgroundColor: '#f00'
    }
})

export default History