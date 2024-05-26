// Made by Didrik
// Purpose: To create a Component to be used in the Change User Details Function of the app.
import React, { useState, useEffect } from 'react';
import { SafeAreaView, TextInput, View, Text, Button, StyleSheet } from 'react-native';
import styles from "../styles/ChangeUserDetailsStyle";
import { fetchUserDetails } from '../services/FirebaseDB';
import CustomAlert from './CustomAlert';

const ChangeUserDetailsForm = () => {
  const [email, setEmail] = useState('');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [userData, setUserData] = useState();
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');

  useEffect(() => {
    const getUserDetails = async () => {
      try {
        const currentUser = auth().currentUser;
        if (currentUser) {
          const userDetails = await fetchUserDetails(currentUser.uid);
          setUserData(userDetails);
          setRole(userData.role);
          setEmail(userData.email);
          setWeight(userData.weight);
          setHeight(userData.height);
        } else {
          setAlertMessage('No user is logged in currently!');
          setAlertVisible(true);
          throw new Error('No user is logged in currently!');
        }
      } catch (error) {
        console.log(2);
        console.error('Error fetching user details:', error);
      }
    };

    getUserDetails();
  }, []);
  
  const validate = (field, value) => {
    const newErrors = { ...errors };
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
          //additional else if case to compare input password to current user password
        } 
        else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/.test(value)){
          newErrors.password = 'Invalid Password'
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

    const handleBlur = (field, value) => {
      validate(field, value);
    };
  
    const handleSubmit = () => {
      const newErrors = {
         ...validate('email', email),
         ...validate('weight', weight),
         ...validate('height', height),
         ...validate('password', password)
      };
  
      if (Object.keys(newErrors).length === 0) {
        const userDetails = {
          email,
          weight,
          height
        };
        console.log('Submitting user details:', userDetails);
        //onSubmit(userDetails);
      } else {
        setErrors(newErrors);
        console.log('Validation errors:', newErrors);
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
            onBlur={() => handleBlur('email', email)}
            keyboardType="email-address"
          />
          {errors.email && <Text style={styles.error}>{errors.email}</Text>}
        </View>
        <View style={styles.box}>
          <TextInput
            style={styles.input}
            placeholder="Weight"
            value={weight}
            onChangeText={setWeight}
            onBlur={() => handleBlur('weight', weight)}
            keyboardType="numeric"
          />
          {errors.weight && <Text style={styles.error}>{errors.weight}</Text>}
        </View>
        <View style={styles.box}>
          <TextInput
            style={styles.input}
            placeholder="Height"
            value={height}
            onChangeText={setHeight}
            onBlur={() => handleBlur('height', height)}
            keyboardType="numeric"
          />
          {errors.height && <Text style={styles.error}>{errors.height}</Text>}
        </View>
        <View style={styles.box}>
          <TextInput
            style={styles.input}
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            onBlur={() => handleBlur('height', height)}
            secureTextEntry
          />
          {errors.password && <Text style={styles.error}>{errors.password}</Text>}
        </View>
        <Button title="Submit" onPress={handleSubmit} />
      </View>
      <CustomAlert
        visible={alertVisible}
        message={alertMessage}
        onClose={() => setAlertVisible(false)}
      />
    </SafeAreaView>
  );
};

export default ChangeUserDetailsForm;
