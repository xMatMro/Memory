import { View, StyleSheet, ScrollView } from 'react-native'
import React, { useEffect, useState, useCallback } from 'react'
import HistoryItem from '../components/HistoryItem'
import { getHistory } from '../storage/history'
import { useFocusEffect } from '@react-navigation/native'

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

    return (
        <ScrollView style={styles.container}>
            {data.map((ele, idx) => (
                <HistoryItem
                    key={idx}
                    day={ele.day}
                    hour={ele.hour}
                    mode={ele.mode}
                    motive={ele.motive}
                    moves={ele.moves}
                />
            ))}
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10
    }
})

export default History