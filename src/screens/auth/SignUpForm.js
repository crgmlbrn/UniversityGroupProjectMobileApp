// Made by Maulish and Ollie
// Purpose: To create a Sign Up Form for the user to be able to enter the details to make their account
import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { signUpWithEmailAndPassword } from '../../services/FirebaseAuth';
import CustomAlert from '../../components/CustomAlert';
import styles from '../../styles/SignUpFormStyles';
import validate from '../../services/SignUpValidate';
import Loading from '../../components/loading';

const SignUpForm = ({ navigation, route }) => {
  const { isAdminSignup } = route.params || { isAdminSignup: false };
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [role, setRole] = useState(isAdminSignup ? 'admin' : 'user');

  const handleBlur = (field, value) => {
    validate(errors, setErrors, field, value);
  };

  const handleSubmit = async () => {
    const newErrors = {
      ...validate(errors, setErrors, 'email', email),
      ...validate(errors, setErrors, 'password', password),
    };

    if (Object.keys(newErrors).length === 0) {
      try {
        const userCredential = await signUpWithEmailAndPassword(
          email,
          password,
          role
        );
        if (userCredential) {
          console.log('User registered successfully:', userCredential);
          setAlertMessage('User registered successfully');
          setAlertVisible(true);
        } else {
          setAlertMessage('Error signing up.');
          setAlertVisible(true);
        }
      } catch (error) {
        console.log('Error during sign up:', error);
      }
    } else {
      setErrors(newErrors);
      console.log('Validation errors:', newErrors);
    }
  };

  // if (loading) {
  //   return (
  //     <Loading />
  //   );
  // }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.innerContainer} >
        <Text style={styles.title} testID='signUpTitle'>
          {isAdminSignup ? 'Register New Admin' : 'Sign Up'}
        </Text>
        <View style={styles.separator} />
        <TextInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          onBlur={() => handleBlur('email', email)}
          style={[styles.input, errors.email && styles.inputError]}
          testID='emailInput'
        />
        {errors.email && <Text style={styles.error} testID='emailError'>{errors.email}</Text>}
        <TextInput
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          onBlur={() => handleBlur('password', password)}
          style={[styles.input, errors.password && styles.inputError]}
          secureTextEntry
          testID='passwordInput'
        />
        {errors.password && <Text style={styles.error} testID='passwordError'>{errors.password}</Text>}
        <TouchableOpacity style={styles.button} onPress={handleSubmit} testID='signUpButton'>
          <Text style={styles.buttonText} testID='signUpButtonLabel'>
            {isAdminSignup ? 'Add Admin Details' : 'Continue'}
          </Text>
        </TouchableOpacity>

        <CustomAlert
          visible={alertVisible}
          message={alertMessage}
          testId={'alert'}
          onClose={() => {
            setAlertVisible(false);
            if (alertMessage === 'User registered successfully') {
              navigation.navigate(isAdminSignup ? 'AdminControls' : 'UserDetailsForm');
            }
          }}
        />
      </View>
    </ScrollView>
  );
};

export default SignUpForm;
