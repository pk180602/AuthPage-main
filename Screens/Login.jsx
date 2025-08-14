import React, { useState } from 'react';
import { View, Text, TextInput, Button, Pressable, Alert } from 'react-native';
import db from '../database/db';

const Login = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (email === '' || password === '') {
      Alert.alert('Please enter both email and password');
    } else {
      db.transaction(tx => {
        tx.executeSql(
          'SELECT * FROM users WHERE email = ? AND password = ?',
          [email, password],
          (_, { rows }) => {
            if (rows.length > 0) {
              Alert.alert('Login successful');
              navigation.navigate('Homescreen');
            } else {
              Alert.alert('Invalid credentials');
            }
          },
          (_, error) => {
            console.error('Login query error:', error);
          }
        );
      });
    }
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text>Login</Text>

      <Text>Email</Text>
      <TextInput placeholder="Enter email" value={email} onChangeText={setEmail} />

      <Text>Password</Text>
      <TextInput placeholder="Enter password" value={password} onChangeText={setPassword} secureTextEntry />

      <Button title="Login" onPress={handleLogin} />

      <Pressable onPress={() => navigation.navigate('Register')}>
        <Text style={{ padding: 10 }}>Don't have an account? Sign Up</Text>
      </Pressable>
    </View>
  );
};

export default Login;