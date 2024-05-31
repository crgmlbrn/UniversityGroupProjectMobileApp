/**
 * File: UserDetailsForm.js
 * Description: This is the UserDetailsForm.js File, purpose is to create and display a screen for the user to
 * input their details for the app. 
 * Author: Maulish, Oliver
 */

import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  Switch,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import styles from '../../styles/UserDetailsStyles';
import {saveDetailsToDB} from '../../services/FirebaseDB';
import auth from '@react-native-firebase/auth';
import CustomAlert from '../../components/CustomAlert';
import { raisinBlack } from '../../assests/colors';

const UserDetailsForm = ({navigation}) => {
  const [name, setName] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [newsletter, setNewsletter] = useState(true);
  const [errors, setErrors] = useState({});
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');


  // function to validate inpts using switch cases
  const validate = (field, value) => {
    const newErrors = {...errors};

    switch (field) {
      case 'name':
        if (!value.trim()) {
          newErrors.name = 'Name is required';
        } else if (!/^[a-zA-Z\s]+$/.test(value)) {
          newErrors.name = 'Name should only contain letters';
        } else {
          delete newErrors.name;
        }
        break;
      case 'height':
        if (!value.trim()) {
          newErrors.height = 'Height is required';
        } else if (isNaN(value) || value <= 0) {
          newErrors.height = 'Height should be a positive number';
        } else {
          delete newErrors.height;
        }
        break;
      case 'weight':
        if (!value.trim()) {
          newErrors.weight = 'Weight is required';
        } else if (isNaN(value) || value <= 0) {
          newErrors.weight = 'Weight should be a positive number';
        } else {
          delete newErrors.weight;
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


  // function to handle submit and save user details to database
  const handleSubmit = async () => {
    const newErrors = {
      ...validate('name', name),
      ...validate('height', height),
      ...validate('weight', weight),
    };

    if (Object.keys(newErrors).length === 0) {
      try {
        const userDetails = {
          name,
          height,
          weight,
          newsletter,
          appliedForPT: false,
        };

        const currentUser = auth().currentUser;
        if (currentUser) {
          await saveDetailsToDB(currentUser.uid, userDetails); // call firebase function to store details
          setAlertMessage('User details saved successfully');
          setAlertVisible(true); // alert the user

        } else {
          throw new Error('No user is currently logged in');
        }
      } catch (error) {
        console.error('Error saving user details:', error);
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
        <Text style={styles.title} testID='userDetailsTitle'>ENTER YOUR DETAILS</Text>
        <View style={styles.separator} />
        <TextInput
          placeholder="Name"
          placeholderTextColor={raisinBlack}
          value={name}
          onChangeText={setName}
          onBlur={() => handleBlur('name', name)}
          style={[styles.input, errors.name && styles.inputError]}
          testID='nameInput'
        />
        {errors.name && <Text style={styles.error} testID='nameError'>{errors.name}</Text>}
        <TextInput
          placeholder="Height"
          placeholderTextColor={raisinBlack}
          value={height}
          onChangeText={setHeight}
          onBlur={() => handleBlur('height', height)}
          style={[styles.input, errors.height && styles.inputError]}
          keyboardType="numeric"
          testID='heightInput'
        />
        {errors.height && <Text style={styles.error} testID='heightError'>{errors.height}</Text>}
        <TextInput
          placeholder="Weight"
          placeholderTextColor={raisinBlack}
          value={weight}
          onChangeText={setWeight}
          onBlur={() => handleBlur('weight', weight)}
          style={[styles.input, errors.weight && styles.inputError]}
          keyboardType="numeric"
          testID='weightInput'
        />
        {errors.weight && <Text style={styles.error} testID='weightError'>{errors.weight}</Text>}
        <View style={styles.switchContainer}>
          <Text style={styles.label} testID='newsletterLabel'>Receive Newsletters</Text>
          <Switch value={newsletter} onValueChange={setNewsletter} testID='newsletterSwitch'/>
        </View>
        <TouchableOpacity style={styles.button} onPress={handleSubmit} testID='submitButton'>
          <Text style={styles.buttonText} testID='submitButtonLabel'>Submit</Text>
        </TouchableOpacity>
        <CustomAlert
          visible={alertVisible}
          message={alertMessage}
          onClose={() => {
            setAlertVisible(false)
            if (alertMessage === 'User details saved successfully') {
              navigation.navigate('MainTab');
            }
          }}
          testId={'alert'}
          
        />
      </View>
    </ScrollView>
  );
};

export default UserDetailsForm;
