import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import HeaderComponent from './HeaderComponent';

const CounterScreen = () => {
    const [count, setCount] = React.useState(0);
    return (
        <View style={styles.container}>
            <HeaderComponent />
            <Text style={styles.title}>CounterScreen</Text>
            <Text style={styles.text}>Count: {count}</Text>
            <Pressable style={styles.button} onPress={() => setCount(count + 1)}>
                <Text style={styles.buttonText}>Increment</Text>
            </Pressable>

            <Pressable style={styles.button} onPress={() => { if (count > 0) setCount(count - 1) }}>
                <Text style={styles.buttonText}>Decrement</Text>
            </Pressable>
        </View>
    )
}

export default CounterScreen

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
    text: {
        fontSize: 18,
    },
    button: {
        marginTop: 20,
        padding: 10,
        backgroundColor: 'blue',
        borderRadius: 5,
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
    },
})