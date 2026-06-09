import React, { useEffect } from 'react';
import {
    View,
    Text,
    FlatList,
    ActivityIndicator,
    StyleSheet,
} from 'react-native';

import { useUserStore } from '../store/userStores';

const HomeScreen = () => {
    const { users, loading, error, fetchUsers } =
        useUserStore();

    useEffect(() => {
        fetchUsers();
    }, []);

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.center}>
                <Text>{error}</Text>
            </View>
        );
    }

    return (
        <FlatList
            data={users}
            keyExtractor={item => item.id.toString()}
            renderItem={({ item }) => (
                <View style={styles.card}>
                    <Text style={styles.name}>
                        {item.name}
                    </Text>

                    <Text>{item.email}</Text>
                </View>
            )}
        />
    );
};

export default HomeScreen;

const styles = StyleSheet.create({
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },

    card: {
        padding: 16,
        margin: 10,
        backgroundColor: '#f5f5f5',
        borderRadius: 8,
    },

    name: {
        fontSize: 18,
        fontWeight: 'bold',
    },
});