/**
 * File: LoginScreen.js
 * Description: This is the LoginScreen.js File, purpose is to create and display the
 *  login screen for the user to log in to the app. 
 * Author: Maulish & Ollie
 */
import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView } from 'react-native';
import styles from '../../styles/LoginScreenStyles';
import {signInWithEmailAndPassword} from '../../services/FirebaseAuth';
import CustomAlert from '../../components/CustomAlert';
import AnimatedButton from '../../animations/AnimatedButton';
import {raisinBlack} from '../../assests/colors';
import auth from '@react-native-firebase/auth';
import {fetchUserDetails} from '../../services/FirebaseDB';

const LoginScreen = ({navigation}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [navigationRoute, setNavigationRoute] = useState('')


  // validation using switch cases
  const validate = (field, value) => {
    const newErrors = {...errors};

    switch (field) {
      case 'email':
        if (!value.trim()) {
          newErrors.email = 'Email is required';
        } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
          newErrors.email = 'Invalid email address';
        } else {
          delete newErrors.email;
        }
        break;
      case 'password':
        if (!value.trim()) {
          newErrors.password = 'Password is required';
        } else if (value.length < 6) {
          newErrors.password = 'Password must be at least 6 characters';
        } else if (!/[A-Z]/.test(value)) {
          newErrors.password =
            'Password must contain at least one uppercase letter';
        } else if (!/[a-z]/.test(value)) {
          newErrors.password =
            'Password must contain at least one lowercase letter';
        } else if (!/[0-9]/.test(value)) {
          newErrors.password = 'Password must contain at least one number';
        } else if (!/[!@#$%^&*(),.?":{}|<>]/.test(value)) {
          newErrors.password =
            'Password must contain at least one special character';
        } else {
          delete newErrors.password;
        }
        break;
      default:
        break;
    }

    setErrors(newErrors);
    return newErrors;
  };

  const handleBlur = (field, value) => {
    validate(field, value);
  };


  // function to handle submit details
  const handleSubmit = async () => {
    const newErrors = {
      ...validate('email', email),
      ...validate('password', password),
    };

    if (Object.keys(newErrors).length === 0) {
      try {
        const userCredential = await signInWithEmailAndPassword( // call function to authenticate user with firebase
          email,
          password,
        );
        if (userCredential) {
          console.log('User signed in successfully:', userCredential);
          const currentUser = auth().currentUser;
          const userDetails = await fetchUserDetails(currentUser.uid); // dynamically set the next navigation route based on user role
          if (userDetails.role === 'admin') {
            setNavigationRoute('AdminStack');
          } else {
            setNavigationRoute('MainTab');
          }
          setAlertMessage('User signed in successfully'); // alert user
          setAlertVisible(true);
        } else {
          console.log('User Not Found');
          setAlertMessage('Email and password not recognised');
          setAlertVisible(true);
        }
      } catch (error) {
        console.log('Error during sign in:', error);
        setAlertMessage(error.message);
        setAlertVisible(true);
      }
    } else {
      setErrors(newErrors);
      console.log('Validation errors:', newErrors);
    }
  };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.innerContainer}>
                <Text style={styles.title} testID='loginTitle'>Login</Text>
                <View style={styles.separator} />
                <TextInput
                    placeholder="Email"
                    placeholderTextColor={raisinBlack}
                    value={email}
                    onChangeText={setEmail}
                    onBlur={() => handleBlur('email', email)}
                    style={[styles.input, errors.email && styles.inputError]}
                    testID='emailInput'
                />
                {errors.email && <Text style={styles.error} testID='emailError'>{errors.email}</Text>}
                <TextInput
                    placeholder="Password"
                    placeholderTextColor={raisinBlack}
                    value={password}
                    onChangeText={setPassword}
                    onBlur={() => handleBlur('password', password)}
                    style={[styles.input, errors.password && styles.inputError]}
                    secureTextEntry
                    testID='passwordInput'
                />
                {errors.password && <Text style={styles.error} testID='passwordError'>{errors.password}</Text>}
                <AnimatedButton
                    onPress={handleSubmit} testID='loginButton'
                    style={styles.button}
                    containerStyle={styles.buttonContainer}
                >
                    <Text style={styles.buttonText} testID='loginButtonLabel'>Login</Text>
                </AnimatedButton>
                <Text style={styles.signupText} testID='signUpPrompt'>Don't have an account?</Text>
                <AnimatedButton
                    onPress={() => navigation.navigate('SignUp')} testID='signUpButton'
                    style={styles.button}
                    containerStyle={styles.buttonContainer}
                >
                    <Text style={styles.buttonText} testID='signUpButtonLabel'>Sign Up</Text>
                </AnimatedButton>

        <CustomAlert
          visible={alertVisible}
          message={alertMessage}
                    testId={'alert'}
          onClose={() => {
            setAlertVisible(false);
            if (alertMessage === 'User signed in successfully') {
              navigation.navigate(navigationRoute);
            }
          }}
        />
      </View>
    </ScrollView>
  );
};

export default LoginScreen;
