/**
 * File: SignUpForm.js
 * Description: This is the SignUpForm.js File, purpose is to create and display the sign up screen for a user to 
 * create an account. 
 * Author: Maulish
 */
import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView } from 'react-native';
import { signUpWithEmailAndPassword } from '../../services/FirebaseAuth';
import CustomAlert from '../../components/CustomAlert';
import styles from '../../styles/SignUpFormStyles';
import validate from '../../services/SignUpValidate';
import auth from '@react-native-firebase/auth';
import AnimatedButton from '../../animations/AnimatedButton';
import { raisinBlack } from '../../assests/colors';

const SignUpForm = ({ navigation, route }) => {
  const { isAdminSignup } = route.params || { isAdminSignup: false };
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [role, setRole] = useState(isAdminSignup ? 'admin' : 'user');


  // display validation error to user
  const handleBlur = (field, value) => {
    validate(errors, setErrors, field, value);
  };


  // function to handle submit details to register new user
  const handleSubmit = async () => {
    const newErrors = {
      ...validate(errors, setErrors, 'email', email),
      ...validate(errors, setErrors, 'password', password),
    };

    if (Object.keys(newErrors).length === 0) {
      try {
        const userCredential = await signUpWithEmailAndPassword(email, password, role); // calls firebase function to register a new user
        if (userCredential) {
          console.log('User registered successfully:', userCredential);
          setAlertMessage('User registered successfully');
          setAlertVisible(true); // alert user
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

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.innerContainer} >
        <Text style={styles.title} testID='signUpTitle'>
          {isAdminSignup ? 'Register New Admin' : 'Sign Up'}
        </Text>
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
          onPress={handleSubmit}
          style={styles.button}
          containerStyle={styles.buttonContainer}
         testID='signUpButton'>
          <Text style={styles.buttonText} testID='signUpButtonLabel'>
            {isAdminSignup ? 'Register Admin' : 'Continue'}
          </Text>
        </AnimatedButton>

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
