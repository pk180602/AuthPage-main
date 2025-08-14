import React from 'react';
import { StyleSheet, Text, View, Pressable, StatusBar } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const StartScreen = ({ navigation }) => {
  const handleStart = async () => {
    try {
      await AsyncStorage.setItem('isPressed', 'true');
      navigation.navigate('Login');
    } catch (error) {
      console.error('AsyncStorage error:', error);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="white" barStyle="dark-content" />
      <Text style={styles.title}>Welcome to the Coffee App</Text>
      <Text style={styles.subtitle}>Simple. Clean. Fast.</Text>
      <Pressable style={styles.button} onPress={handleStart}>
        <Text style={styles.buttonText}>Get Started</Text>
      </Pressable>
    </View>
  );
};

export default StartScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 10,
    color: 'black',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 30,
    color: 'gray',
    textAlign: 'center',
  },
  button: {
    backgroundColor: 'black',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
  },
});