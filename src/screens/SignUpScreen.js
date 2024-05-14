// SignUpScreen.js

import React, { useState } from 'react';
import { View, TextInput, Button } from 'react-native';
import SignUpScreenStyles from '../styles/SignUpScreenStyles';

function SignUpScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');

  const handleSignUp = () => {
    // Handle sign up logic here
    console.log("Registering:", username, email, password);
  };

  return (
    <View style={SignUpScreenStyles.container}>
      <TextInput
        style={SignUpScreenStyles.input}
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
      />
      <TextInput
        style={SignUpScreenStyles.input}
        placeholder="Email"
        value={email}
        keyboardType="email-address"
        onChangeText={setEmail}
      />
      <TextInput
        style={SignUpScreenStyles.input}
        placeholder="Password"
        value={password}
        secureTextEntry
        onChangeText={setPassword}
      />
      <Button title="Sign Up" onPress={handleSignUp} />
    </View>
  );
}

export default SignUpScreen;
