// src/screens/LoginScreen.js

import React from 'react';
import { View, Text, Button } from 'react-native';
import LoginScreenStyles from '../styles/LoginScreenStyles';
import LoginForm from '../components/LoginForm';

function LoginScreen({ navigation }) {
    const handleLogin = (username, password) => {
        // Handle login logic here
        console.log("Login with:", username, password);
    };

    return (
        <View style={LoginScreenStyles.container}>
            <LoginForm onLogin={handleLogin} />
            <Text style={LoginScreenStyles.signupText}>Don't have an account?</Text>
            <Button
                title="Sign Up"
                onPress={() => navigation.navigate('SignUp')}
            />
        </View>
    );
}

export default LoginScreen;
