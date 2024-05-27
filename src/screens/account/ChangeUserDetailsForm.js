// Made by Didrik
// Purpose: To create a Component to be used in the Change User Details Function of the app.
import React, { useState, useEffect } from 'react';
import { SafeAreaView, TextInput, View, Text, Button, StyleSheet } from 'react-native';
import styles from "../../styles/ChangeUserDetailsStyle";
import { updateUserDetails } from '../../services/FirebaseDB';
import { reauthenticateUser } from '../../services/FirebaseAuth';
import auth from '@react-native-firebase/auth';
import CustomAlert from '../../components/CustomAlert';

const ChangeUserDetails = ({route, navigation}) => {
  const {userDetails, userEmail} = route.params;
  const [email, setEmail] = useState('');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    setEmail(userEmail);
    setHeight(userDetails.height);
    setWeight(userDetails.weight);
    setLoading(false);
  }, [])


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


  
    const handleSubmit = async () => {
      const newErrors = {
         ...validate('email', email),
         ...validate('weight', weight),
         ...validate('height', height),
         ...validate('password', password),
      };

      if (Object.keys(newErrors).length === 0){
      try {
        const currentUser = auth().currentUser;
        if (currentUser) {
          const isReauthenticated = await reauthenticateUser(password);
          if (isReauthenticated) {
            const userDetails = { email, height, weight };
            await updateUserDetails(currentUser.uid, userDetails);
            setAlertMessage('User details updated successfully');
            setAlertVisible(true);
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
  
    if (loading) {
      return (
        <View style={styles.loadingContainer}>
          <Text>Loading...</Text>
        </View>
      );
    }


  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.innerContainer}>
        <View style={styles.row}>
          <Text style={styles.label}>Email Address</Text>
          <TextInput
            style={styles.input}
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            onBlur={() => handleBlur('email', email)}
            keyboardType="email-address"
          />
          <Text></Text>
        </View>
        {errors.email && <Text style={styles.error}>{errors.email}</Text>}
        <View style={styles.row}>
          <Text style={styles.label}>Weight</Text>
          <TextInput
            style={styles.input}
            placeholder="Weight"
            value={weight}
            onChangeText={setWeight}
            onBlur={() => handleBlur('weight', weight)}
            keyboardType="numeric"
          />
          <Text style={styles.label}>kg</Text>
          
        </View>
        {errors.weight && <Text style={styles.error}>{errors.weight}</Text>}
        <View style={styles.row}>
          <Text style={styles.label}>Height</Text>
          <TextInput
            style={styles.input}
            placeholder="Height"
            value={height}
            onChangeText={setHeight}
            onBlur={() => handleBlur('height', height)}
            keyboardType="numeric"
          />
          <Text style={styles.label}>cm</Text>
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
        onClose={() => {
          setAlertVisible(false) 
          if(alertMessage === 'User details updated successfully'){
            navigation.navigate("ViewAccount");
          }
        }}
      />
    </SafeAreaView>
  );
};

export default ChangeUserDetails;
