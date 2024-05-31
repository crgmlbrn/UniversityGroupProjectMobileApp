/**
 * File: UpdateProgressForm.js
 * Description: This file contains the UpdateProgressForm component, which handles user input for adding new progress to a relevant goal.
 * Author: Hal 180722370, Maulish
 * 
 * Component: UpdateProgressForm
 * @param {function} setRenderForm - Function to toggle the rendering of the form
 * @param {object} goal - The goal object to which progress is being added
 * @param {object} navigation - Navigation object to handle navigation between screens
 * @returns {JSX.Element} The rendered UpdateProgressForm component
 */


import React, {useState} from 'react';
import {Text, TextInput, TouchableOpacity, View} from 'react-native';
import GoalStyles from '../../../styles/GoalStyles';
import auth from '@react-native-firebase/auth';
import {updateGoalProgress} from '../../../services/FirebaseDB';
import CustomAlert from '../../CustomAlert';
import { raisinBlack } from '../../../assests/colors';

const UpdateProgressForm = ({setRenderForm, goal, navigation}) => {
  const [newProgress, setNewProgress] = useState('');
  const [errors, setErrors] = useState({});
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');

  const validate = (field, value) => {
    const newErrors = {...errors};

    switch (field) {
      case 'newProgress':
        if (!value.trim()) {
          newErrors.newProgress = 'Progress is required';
        } else if (isNaN(value) || value <= 0) {
          newErrors.newProgress = 'Value must be a number greater than 0';
        } else {
          delete newErrors.newProgress;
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
  // function to submit updating progress of a goal
  const handleSubmit = async () => {
    const newErrors = {
      ...validate('newProgress', newProgress),
    };

    if (Object.keys(newErrors).length === 0) {
      try {
        const currentUser = auth().currentUser;
        if (currentUser) {
          // call the update goal progress function to update progress on DB
          await updateGoalProgress(currentUser.uid, goal.id, newProgress); 
          setAlertMessage('Progress updated successfully');
          setAlertVisible(true); // alert the user regarding update
          //setRenderForm(false);
          console.log('HERE SUBMITTING', goal);
        } else {
          throw new Error('No user is currently logged in');
        }
      } catch (error) {
        console.error('Error updating goal progress:', error);
        setAlertMessage('Failed to update progress');
        setAlertVisible(true);
      }
    } else { // if validation errors then catch and set error to display to user
      setErrors(newErrors);
      console.log('Validation errors:', newErrors);
    }
  };

  return (
    <View contentContainerStyle={GoalStyles.card}>
      <Text style={GoalStyles.label}>Add new progress:</Text>
      <TextInput
        style={GoalStyles.input}
        value={newProgress}
        onChangeText={setNewProgress}
        onBlur={() => handleBlur('newProgress', newProgress)}
        placeholder="Enter new progress"
        placeholderTextColor={raisinBlack}
        keyboardType="numeric"
      />
      {errors.newProgress && (
        <Text style={GoalStyles.error}>{errors.newProgress}</Text>
      )}
      <TouchableOpacity style={GoalStyles.button} onPress={handleSubmit}>
        <Text style={GoalStyles.buttonText}>Submit</Text>
      </TouchableOpacity>
      <CustomAlert
        visible={alertVisible}
        message={alertMessage}
        onClose={() => {
          setAlertVisible(false);
          if(alertMessage === 'Progress updated successfully'){
            navigation.navigate("ViewGoals");
          }
        }
        }
      />
    </View>
  );
};

export default UpdateProgressForm;
