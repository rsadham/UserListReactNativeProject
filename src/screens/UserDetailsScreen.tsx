import { StyleSheet, Text, View } from 'react-native'
import React from 'react'


const User = ({ name, age }: { name: string, age: number }) => {
    return (
        <Text>{name} - {age} years old</Text>
    );
}

const employees = [
    { name: 'Alice', age: 30 },
    { name: 'Bob', age: 25 },
    { name: 'Charlie', age: 35 },
    { id: 4, name: "John", age: 28 },
    { id: 5, name: "Sara", age: 32 },
    { id: 6, name: "David", age: 40 },
];

const UserDetailsScreen = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>UserDetailsScreen</Text>
            <User name="John Doe" age={21} />
            {employees.map((employee, index) => (
                <User key={index} name={employee.name} age={employee.age} />
            ))}
        </View>
    )
}

export default UserDetailsScreen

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