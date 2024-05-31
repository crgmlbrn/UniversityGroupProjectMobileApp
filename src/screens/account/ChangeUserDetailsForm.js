/**
 * File: ChangeUserDetailsForm.js
 * Description: This is the ChangeUserDetailsForm.js File, purpose is to 
 * create a Component to be used in the Change User Details Function of the app.
 * Author: Didrik, Maulish
 */

import React, { useState, useEffect } from 'react';
import { SafeAreaView, TextInput, View, Text, Button, StyleSheet, TouchableOpacity } from 'react-native';
import styles from "../../styles/ChangeUserDetailsStyle";
import { updateUserDetails } from '../../services/FirebaseDB';
import { reauthenticateUser } from '../../services/FirebaseAuth';
import auth from '@react-native-firebase/auth';
import CustomAlert from '../../components/CustomAlert';
import Loading from '../../components/loading';
import { raisinBlack } from '../../assests/colors';

// Component to handle user details change
const ChangeUserDetails = ({route, navigation}) => { 
  // Destructure route parameters to get userDetails and userEmail
  const {userDetails, userEmail} = route.params;

  // State variables for input fields, errors, alerts, and loading state
  const [email, setEmail] = useState('');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [loading, setLoading] = useState(true);

  // useEffect to set initial values from route params and stop loading
  useEffect(()=>{
    setEmail(userEmail);
    setHeight(userDetails.height);
    setWeight(userDetails.weight);
    setLoading(false);
  }, [])

  // Function to validate input fields
  const validate = (field, value) => {
    const newErrors = { ...errors };

    // Switch case to handle validation for each field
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
      case 'weight':
        if (!value.trim()) {
          newErrors.weight = 'Weight is required ';
        } else if (isNaN(value) || value <= 0){
          newErrors.weight = 'Weight must be a number greater than 0';
        } else {
          delete newErrors.weight;
        }
        break;
      case 'height':
          if (!value.trim()) {
            newErrors.height = 'Height is required ';
          } else if (isNaN(value) || value <= 0){
            newErrors.height = 'Height must be a number greater than 0';
          } else {
            delete newErrors.height;
          }
          break;
      case 'password':
        if (!value.trim()) {
          newErrors.password = 'Current user password is required';
        }
        else {
          delete newErrors.password;
        }
          break;
      default:
        break;
    }
    setErrors(newErrors);
    return newErrors;
  };

    // Handle blur event for input fields to validate them
    const handleBlur = (field, value) => {
      validate(field, value);
    };


    // Function to handle the form submission
    const handleSubmit = async () => {
      // Validate all fields before proceeding
      const newErrors = {
        ...validate('email', email),
        ...validate('weight', weight),
        ...validate('height', height),
        ...validate('password', password),
      };
      
      // If no errors, proceed to reauthenticate and update user details
      if (Object.keys(newErrors).length === 0){
      try {
        const currentUser = auth().currentUser;
        if (currentUser) {
          const isReauthenticated = await reauthenticateUser(password); // reauthenticate for safety purposes
          if (isReauthenticated) {
            const userDetails = { email, height, weight };
            await updateUserDetails(currentUser.uid, userDetails); // proceed to update user details if user reautheticated 
            setAlertMessage('User details updated successfully');
            setAlertVisible(true); // alert user
          } else{
            setAlertMessage('Incorrect password or error updating details. Please try again.');
            setAlertVisible(true);
          }
        } else {
          throw new Error('No user is currently logged in');
        }
      } catch (error) {
        console.error('Error updating user details:', error);
        setAlertMessage('Failed to update user details');
        setAlertVisible(true);
      }
    } else{
      setErrors(newErrors);
      console.log('Validation errors:', newErrors);
    }
    };
  
    // If loading, display loading component
    if (loading) {
      return (
        <Loading />
      );
    }


  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title} testID='userDetialsTitle'>Change Personal info</Text>
      <View style={styles.innerContainer}>
        <View style={styles.row}>
          <Text style={styles.label} testID='emailLabel'>Email Address </Text>
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor={raisinBlack}
            value={email}
            onChangeText={setEmail}
            onBlur={() => handleBlur('email', email)}
            keyboardType="email-address"
            testID='emailInput'
          />
        </View>
        {errors.email && <Text style={styles.error} testID='emailError'>{errors.email}</Text>}
        <View style={styles.row}>
          <Text style={styles.label} testID='weightLabel'>Weight(kg) </Text>
          <TextInput
            style={styles.input}
            placeholder="Weight"
            placeholderTextColor={raisinBlack}
            value={weight}
            onChangeText={setWeight}
            onBlur={() => handleBlur('weight', weight)}
            keyboardType="numeric"
            testID='weightInput'
          />
        </View>
        {errors.weight && <Text style={styles.error} testID='weightError'>{errors.weight}</Text>}
        <View style={styles.row}>
          <Text style={styles.label} testID='heightLabel'>Height(cm) </Text>
          <TextInput
            style={styles.input}
            placeholder="Height"
            placeholderTextColor={raisinBlack}
            value={height}
            onChangeText={setHeight}
            onBlur={() => handleBlur('height', height)}
            keyboardType="numeric"
            testID='heightInput'
          />
        </View>
        {errors.height && <Text style={styles.error} testID='heightError'>{errors.height}</Text>}
        <View style={styles.row}>
          <Text style={styles.label} testID='passwordLabel'>Password </Text>
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor={raisinBlack}
            value={password}
            onChangeText={setPassword}
            onBlur={() => handleBlur('password', password)}
            secureTextEntry
            testID='passwordInput'
          />
        </View>
        {errors.password && <Text style={styles.error} testID='passwordError'>{errors.password}</Text>}
        
      </View>
      <TouchableOpacity style={styles.button} onPress={handleSubmit} testID='submitButton'>
          <Text style={styles.buttonText}testID='submitButtonLabel'>Change User Details</Text>
      </TouchableOpacity>
      <CustomAlert
        visible={alertVisible}
        message={alertMessage}
        onClose={() => {
          setAlertVisible(false) 
          if(alertMessage === 'User details updated successfully'){
            navigation.navigate("ViewAccount");
          }
        }}
        testId={'alert'}
      />
    </SafeAreaView>
  );
};

export default ChangeUserDetails;
