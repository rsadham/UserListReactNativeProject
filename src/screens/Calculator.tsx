import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';

import { evaluate } from 'mathjs';

export default function App() {
    const [input, setInput] = useState('');

    const handlePress = (value: string) => {
        setInput((prev) => prev + value);
    };

    const calculate = () => {
        try {
            const result = evaluate(input);
            setInput(result.toString());
        } catch {
            setInput('Error');
        }
    };

    const clear = () => {
        setInput('');
    };

    const buttons = [
        ['7', '8', '9', '/'],
        ['4', '5', '6', '*'],
        ['1', '2', '3', '-'],
        ['0', '.', '=', '+'],
    ];

    return (
        <View style={styles.container}>
            <View style={styles.display}>
                <Text style={styles.displayText}>
                    {input || '0'}
                </Text>
            </View>

            {buttons.map((row, rowIndex) => (
                <View key={rowIndex} style={styles.row}>
                    {row.map((item) => (
                        <TouchableOpacity
                            key={item}
                            style={styles.button}
                            onPress={() =>
                                item === '='
                                    ? calculate()
                                    : handlePress(item)
                            }
                        >
                            <Text style={styles.buttonText}>{item}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            ))}

            <TouchableOpacity
                style={[styles.button, styles.clearButton]}
                onPress={clear}
            >
                <Text style={styles.buttonText}>CLEAR</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        justifyContent: 'flex-end',
        padding: 20,
    },
    display: {
        marginBottom: 20,
        padding: 20,
        backgroundColor: '#fff',
        borderRadius: 10,
    },
    displayText: {
        fontSize: 40,
        textAlign: 'right',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    button: {
        flex: 1,
        height: 70,
        backgroundColor: '#2196F3',
        margin: 5,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    clearButton: {
        backgroundColor: '#f44336',
        marginTop: 10,
    },
    buttonText: {
        color: '#fff',
        fontSize: 24,
        fontWeight: 'bold',
    },
});