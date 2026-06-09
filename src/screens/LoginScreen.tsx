import { Pressable, StyleSheet, Text, TextInput, View, Alert } from 'react-native'
import React from 'react'

const LoginScreen = () => {

    const [username, setUsername] = React.useState('');
    const [password, setPassword] = React.useState('');


    return (
        <View style={styles.container}>
            <Text style={styles.welcomeText}>LoginScreen</Text>

            <Text style={styles.title}>Username</Text>


            <TextInput
                style={styles.input}
                value={username}
                onChangeText={setUsername}
            />

            <Text style={styles.title}>Password</Text>
            <TextInput
                style={styles.input}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
            />

            <Pressable style={styles.button} onPress={() => {
                // Handle login logic here
                console.log('Username:', username);
                console.log('Password:', password);
                Alert.alert('Login Info', `Username: ${username}\nPassword: ${password}`);
            }}><Text style={styles.buttonText}>Login</Text></Pressable>


        </View>
    )
}

export default LoginScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    welcomeText: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    input: {
        width: '80%',
        height: 40,
        borderColor: 'gray',
        borderWidth: 1,
        marginBottom: 20,
        paddingHorizontal: 10,
    },
    button: {
        backgroundColor: '#007AFF',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 5,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        alignSelf: 'flex-start',
        marginLeft: '10%',
        marginBottom: 5,
    },
})