import { Text, StyleSheet } from 'react-native'
import React from 'react'



export default function HeaderComponent() {

    const name = 'Sadham Header Component';
    const age = 17;
    return (
        <Text style={styles.title}>{age > 18 ? name : 'Minor'}</Text>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
    },
})