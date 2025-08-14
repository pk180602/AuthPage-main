import React, { useState } from 'react';
import { View, Text, TextInput, Button, Pressable, Alert } from 'react-native';
import db from '../database/db';

const Register = ({ navigation }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = () => {
    if (name === '' || email === '' || password === '') {
      Alert.alert('Please fill all fields');
    } else {
      db.transaction(tx => {
        tx.executeSql(
          'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
          [name, email, password],
          (_, result) => {
            Alert.alert('Registration successful');
            navigation.navigate('Login');
          },
          (_, error) => {
            if (error.message.includes('UNIQUE constraint failed')) {
              Alert.alert('Email already registered');
            } else {
              console.error('Registration error:', error);
            }
          }
        );
      });
    }
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text>Register</Text>

      <Text>Name</Text>
      <TextInput placeholder="Enter name" value={name} onChangeText={setName} />

      <Text>Email</Text>
      <TextInput placeholder="Enter email" value={email} onChangeText={setEmail} />

      <Text>Password</Text>
      <TextInput placeholder="Enter password" value={password} onChangeText={setPassword} secureTextEntry />

      <Button title="Register" onPress={handleRegister} />

      <Pressable onPress={() => navigation.navigate('Login')}>
        <Text style={{ padding: 10 }}>Already have an account? Login</Text>
      </Pressable>
    </View>
  );
};

export default Register;