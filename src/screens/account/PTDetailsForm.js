/**
 * File: PTDetailsForm.js
 * Description: This is the PTDetailsForm.js File, Purpose is to create a personal trainer to be displayed in the app. 
 * Author: Maulish
 */

import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import styles from '../../styles/PTDetailsFormStyles';
import CustomAlert from '../../components/CustomAlert';
import auth from '@react-native-firebase/auth';
import { savePersonalTrainerDetails } from '../../services/FirebaseDB';
import { raisinBlack } from '../../assests/colors';

// Component to handle personal trainer details form
const TrainerDetailsForm = ({navigation}) => {
  // State variables for form inputs, errors, and alert messages
  const [location, setLocation] = useState('');
  const [speciality, setSpeciality] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState({});
  const [alertMessage, setAlertMessage] = useState('');
  const [alertVisible, setAlertVisible] = useState(false);

  // Function to validate form inputs
  const validate = () => {
    const newErrors = {};
    if (!location.trim()) {
      newErrors.location = 'Location is required';
    }
    if (!speciality.trim()) {
      newErrors.speciality = 'Speciality is required';
    }
    if (!description.trim()) {
      newErrors.description = 'Description is required';
    }
    return newErrors;
  };

  // Function to handle form submission
  const handleSubmit = async () => {
    const newErrors = validate();
    if (Object.keys(newErrors).length === 0) {
      // Create an object with trainer details
      try {
        const trainerDetails = {
          location,
          speciality,
          description,
          appliedForPT: true,
        };

        // Get the current authenticated user
        const currentUser = auth().currentUser;

        if (currentUser) {
          // Save trainer details to the database
          await savePersonalTrainerDetails(currentUser.uid, trainerDetails);
          setAlertMessage(
            'Your details have been submitted for review. If approved, all your templates will be immediately published.',
          );
          setAlertVisible(true); // alert user
        } else {
          setAlertMessage(
            'There was a problem saving detail, please try again.',
          );
          setAlertVisible(true);
          throw new Error('No user is currently logged in');
        }
      } catch (error) {
        console.error('Error saving personal trainer details:', error);
      }
    } else {
      setErrors(newErrors);
      console.log('Validation errors:', newErrors);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.innerContainer}>
        <Text style={styles.title} testID='ptTitle'>Enter Details</Text>
        <View style={styles.separator} />
        <TextInput
          placeholder="Location (City)"
          placeholderTextColor={raisinBlack}
          value={location}
          onChangeText={setLocation}
          style={[styles.input, errors.location && styles.inputError]}
          testID='locationInput'
        />
        {errors.location && <Text style={styles.error} testID='locationError'>{errors.location}</Text>}
        <TextInput
          placeholder="Speciality"
          value={speciality}
          onChangeText={setSpeciality}
          placeholderTextColor={raisinBlack}
          style={[styles.input, errors.speciality && styles.inputError]}
          testID='specialityInput'
        />
        {errors.speciality && (
          <Text style={styles.error} testID='specialityError'>{errors.speciality}</Text>
        )}
        <TextInput
          placeholder="Description"
          value={description}
          onChangeText={setDescription}
          placeholderTextColor={raisinBlack}
          style={[styles.textArea, errors.description && styles.inputError]}
          multiline
          numberOfLines={4}
          testID='descriptionInput'
        />
        {errors.description && (
          <Text style={styles.error} testID='descriptionError'>{errors.description}</Text>
        )}
        <TouchableOpacity style={styles.button} onPress={handleSubmit} testID='submitButton'>
          <Text style={styles.buttonText} testID='submitButtonLabel'>Submit</Text>
        </TouchableOpacity>
        <CustomAlert
          visible={alertVisible}
          message={alertMessage}
          testId={'alert'}
          onClose={() => {
            setAlertVisible(false);
            if (
              alertMessage ===
              'Your details have been submitted for review. If approved, all your templates will be immediately published.'
            ) {
              navigation.navigate('Breakdown');
            } else {
              navigation.navigate('ViewAccount');
            }
          }}
        />
      </View>
    </ScrollView>
  );
};

export default TrainerDetailsForm;
