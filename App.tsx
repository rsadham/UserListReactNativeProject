import React from 'react';
import { SafeAreaView } from 'react-native';
import HomeScreen from './src/screens/HomeScreen';
import LoginScreen from './src/screens/LoginScreen';
import CounterScreen from './src/screens/CounterScreen';
import UserDetailsScreen from './src/screens/UserDetailsScreen';
import Calculator from './src/screens/Calculator';

function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <HomeScreen />
    </SafeAreaView>
  );
}

export default App;

