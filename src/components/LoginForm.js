// src/components/LoginForm.js

import React, { useState } from 'react';
import { View, TextInput, Button } from 'react-native';
import LoginScreenStyles from '../styles/LoginScreenStyles';

function LoginForm({ onLogin }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = () => {
        onLogin(username, password);
    };

    return (
        <View>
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
        </View>
    );
}

export default LoginForm;
