// src/screens/SignUpScreen.js

import React from 'react';
import { View } from 'react-native';
import SignUpScreenStyles from '../styles/SignUpScreenStyles';
import SignUpForm from '../components/SignUpForm';

function SignUpScreen() {
  const handleSignUp = (username, email, password) => {
    // Handle sign up logic here
    console.log("Registering:", username, email, password);
  };

  return (
    <View style={SignUpScreenStyles.container}>
      <SignUpForm onSignUp={handleSignUp} />
    </View>
  );
}

export default SignUpScreen;
