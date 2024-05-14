// LoginScreen.js

import React, { useState } from 'react';
import { View, TextInput, Button, Text } from 'react-native';
import LoginScreenStyles from '../styles/LoginScreenStyles';

function LoginScreen({ navigation }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = () => {
        // Handle login logic here
        console.log("Login with:", username, password);
    };

    return (
        <View style={LoginScreenStyles.container}>
            <TextInput
                style={LoginScreenStyles.input}
                placeholder="Username"
                value={username}
                onChangeText={setUsername}
            />
            <TextInput
                style={LoginScreenStyles.input}
                placeholder="Password"
                value={password}
                secureTextEntry
                onChangeText={setPassword}
            />
            <Button title="Log In" onPress={handleLogin} />
            <Text style={LoginScreenStyles.signupText}>Don't have an account?</Text>
            <Button
                title="Sign Up"
                onPress={() => navigation.navigate('SignUp')}
            />
        </View>
    );
}

export default LoginScreen;
