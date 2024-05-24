// Made by Didrik
// Purpose: To create a Component to be used in the Change Email Function of the app.
import React, { useState } from 'react';
import { SafeAreaView, TextInput, View, Text, Button, StyleSheet } from 'react-native';
// Ensure the styles are imported correctly
import styles from "../styles/ChangeUserDetailsStyle";

const ChangeEmailComponent = () => {
  const [email, setEmail] = useState('');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const validateFields = () => {
    try {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;
      let errorType = '';
  
      if (!email || !weight || !height || !password) {
        errorType = 'missingFields';
      } else if (!emailRegex.test(email)) {
        errorType = 'invalidEmail';
      } else if (!passwordRegex.test(password)) {
        errorType = 'invalidPassword';
      }
  
      switch (errorType) {
        case 'missingFields':
          setErrorMessage('All fields are required');
          return false;
        case 'invalidEmail':
          setErrorMessage('Invalid email format');
          return false;
        case 'invalidPassword':
          setErrorMessage('Password must be at least 6 characters long, include an uppercase letter, a lowercase letter, a number, and a special character');
          return false;
        default:
          setErrorMessage('');
          return true;
      }
    } catch (error) {
      setErrorMessage('An unexpected error occurred during validation');
      console.error('Validation error:', error);
      return false;
    }
  };

  const handleSubmit = () => {
    try {
      if (validateFields()) {
        console.log('All fields are valid, proceed with the operation');
        // Proceed with further operations such as API calls
      }
    } catch (error) {
      setErrorMessage('An unexpected error occurred during submission');
      console.error('Submission error:', error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.innerContainer}>
        <View style={styles.box}>
          <TextInput
            style={styles.input}
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />
          <Text style={styles.displayText}>{email}</Text>
        </View>
        <View style={styles.box}>
          <TextInput
            style={styles.input}
            placeholder="Weight"
            value={weight}
            onChangeText={setWeight}
            keyboardType="numeric"
          />
          <Text style={styles.displayText}>{weight}</Text>
        </View>
        <View style={styles.box}>
          <TextInput
            style={styles.input}
            placeholder="Height"
            value={height}
            onChangeText={setHeight}
            keyboardType="numeric"
          />
          <Text style={styles.displayText}>{height}</Text>
        </View>
        <View style={styles.box}>
          <TextInput
            style={styles.input}
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
          <Text style={styles.displayText}>{password}</Text>
        </View>
        {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}
        <Button title="Submit" onPress={handleSubmit} />
      </View>
    </SafeAreaView>
  );
};

export default ChangeEmailComponent;
