import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import styles from '../styles/SignUpFormStyles';
import appAuth from '../services/RegisterLogin';

const SignUpForm = ({ onSubmit }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
  
    const handleSubmit = () => {
      const userDetails = {
        email,
        password,
      };
      console.log('Submitting user details:', userDetails);
      onSubmit(userDetails);
    };
  
    return (
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.innerContainer}>
          <Text style={styles.title}>Sign Up</Text>
          <View style={styles.separator} />
          <TextInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
          />
          <TextInput
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            style={styles.input}
            secureTextEntry
          />
          <TouchableOpacity style={styles.button} onPress={handleSubmit}>
            <Text style={styles.buttonText}>Continue to adding details</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  };

export default SignUpForm;
