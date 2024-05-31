/**
 * File: GoalForm.js
 * Description: This file contains the GoalForm component, which serves as a form for users to input goals. 
 * Different inputs are required based on the type of goal, and all inputs are validated.
 * Author: Hal 180722370, Maulish
 * 
 */
import React, {useState} from 'react';
import {View, Text, TextInput, TouchableOpacity, Alert} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import {isMatch, isBefore, parse, format} from 'date-fns';
import CardioGoalForm from './CardioGoalForm';
import RTGoalForm from './RTGoalForm';
import TotalGoalForm from './TotalGoalForm';
import GoalStyles from '../../../styles/GoalStyles';
import auth from '@react-native-firebase/auth';
import {addGoal} from '../../../services/FirebaseDB';
import { raisinBlack } from '../../../assests/colors';

// GoalForm component receives navigation prop
const GoalForm = ({navigation}) => {
  // State variables for form fields and error messages
  const [title, setTitle] = useState('');
  const [endDate, setEndDate] = useState('');
  const [targetExerciseType, setTargetExerciseType] = useState('');
  const [targetExercise, setTargetExercise] = useState('');
  const [targetMetric, setTargetMetric] = useState('');
  const [targetValue, setTargetValue] = useState('');
  const [errors, setErrors] = useState({});

  // Function to validate form fields
  const validate = (field, value) => {
    const newErrors = {...errors};

    switch (field) {
      case 'title':
        if (!value.trim()) {
          newErrors.title = 'Title is required';
        } else {
          delete newErrors.title;
        }
        break;
      case 'endDate':
        if (!value.trim()) {
          newErrors.endDate = 'Deadline is required ';
        } else if (!isMatch(value, 'dd/MM/yyyy')) {
          newErrors.endDate = 'Date needs to be in DD/MM/YYYY format';
        } else if (
          isBefore(parse(value, 'dd/MM/yyyy', new Date()), new Date())
        ) {
          newErrors.endDate = 'Date needs to be after the current date';
        } else {
          delete newErrors.endDate;
        }
        break;
      case 'targetExerciseType':
        if (!value.trim()) {
          newErrors.targetExerciseType = 'Exercise type is required';
        } else {
          delete newErrors.targetExerciseType;
        }
      case 'targetExercise':
        if (!value.trim()) {
          newErrors.targetExercise = 'Exercise is required';
        } else {
          delete newErrors.targetExercise;
        }
        break;
      case 'targetMetric':
        if (!value.trim()) {
          newErrors.targetMetric = 'Metric is required';
        } else {
          delete newErrors.targetMetric;
        }
        break;
      case 'targetValue':
        if (!value.trim()) {
          newErrors.targetValue = 'Value is required';
        } else if (isNaN(value) || value <= 0) {
          newErrors.targetValue = 'Value must be a number greater than 0';
        } else {
          delete newErrors.targetValue;
        }
        break;
      default:
        break;
    }

    setErrors(newErrors);
    return newErrors;
  };

  // Function to handle field blur event for validation
  const handleBlur = (field, value) => {
    validate(field, value);
  };

  // Function to handle form submission
  const handleSubmit = async () => {
    // Validate all fields before submission
    const newErrors = {
      ...validate('title', title),
      ...validate('endDate', endDate),
      ...validate('targetExerciseType', targetExerciseType),
      ...validate('targetExercise', targetExercise),
      ...validate('targetMetric', targetMetric),
      ...validate('targetValue', targetValue),
    };

    if (Object.keys(newErrors).length === 0) {
      // If no validation errors, proceed with form submission
      try {
        const newGoal = {
          title,
          startDate: format(new Date(), 'dd/MM/yyyy'),
          endDate,
          targetExerciseType,
          targetExercise,
          targetMetric,
          targetValue,
          progress: 0,
        };

        const currentUser = auth().currentUser;
        if (currentUser) {
          await addGoal(currentUser.uid, newGoal); // Add goal to Firebase
          Alert.alert('Success', 'Goal added successfully'); // Show success alert
          navigation.navigate('ViewGoals'); // Navigate to ViewGoals screen
          console.log(newGoal);
        } else {
          throw new Error('No user is currently logged in');
        }
      } catch (error) {
        console.error('Error adding goal:', error);
        Alert.alert('Error', error.message); // Show error alert
      }
    } else {
      setErrors(newErrors); // Set validation errors
      console.log('Validation errors:', newErrors);
    }
  };

  return (
    // Form container
    <View style={GoalStyles.container}>
        <Text style={GoalStyles.cardTitle}>Input Form</Text>
        <Text style={GoalStyles.label}>Title:</Text>
        <TextInput
          style={GoalStyles.input}
          value={title}
          onChangeText={setTitle}
          onBlur={() => handleBlur('title', title)}
          placeholder="Enter title"
          placeholderTextColor={raisinBlack}
        />
        {errors.title && <Text style={GoalStyles.error}>{errors.title}</Text>}

        <Text style={GoalStyles.label}>Deadline:</Text>
        <TextInput
          style={GoalStyles.input}
          value={endDate}
          onChangeText={setEndDate}
          onBlur={() => handleBlur('endDate', endDate)}
          placeholder="DD/MM/YYYY"
          placeholderTextColor={raisinBlack}
        />
        {errors.endDate && (
          <Text style={GoalStyles.error}>{errors.endDate}</Text>
        )}
        <Text style={GoalStyles.label}>Target Exercise Type:</Text>
        
        <Picker
          selectedValue={targetExerciseType}
          style={{ ...GoalStyles.input, width: "70%"}}
          onValueChange={itemValue => setTargetExerciseType(itemValue)}
          onBlur={() => handleBlur('targetExerciseType', targetExerciseType)}>
          <Picker.Item label="Select exercise type" value="" />
          <Picker.Item label="Cardio" value="cardio" />
          <Picker.Item label="Resistance Training" value="rt" />
          <Picker.Item label="Total number of workouts" value="*" />
        </Picker>
        
        {errors.targetExerciseType && (
          <Text style={GoalStyles.error}>{errors.targetExerciseType}</Text>
        )}

        {targetExerciseType === 'cardio' && (
          <CardioGoalForm
            targetExercise={targetExercise}
            setTargetExercise={setTargetExercise}
            targetMetric={targetMetric}
            setTargetMetric={setTargetMetric}
            targetValue={targetValue}
            setTargetValue={setTargetValue}
            errors={errors}
            setErrors={setErrors}
          />
        )}
        {targetExerciseType === 'rt' && (
          <RTGoalForm
            targetExercise={targetExercise}
            setTargetExercise={setTargetExercise}
            setTargetMetric={setTargetMetric}
            targetValue={targetValue}
            setTargetValue={setTargetValue}
            errors={errors}
            setErrors={setErrors}
          />
        )}
        {targetExerciseType === '*' && (
          <TotalGoalForm
            targetExercise={targetExercise}
            setTargetExercise={setTargetExercise}
            setTargetMetric={setTargetMetric}
            targetValue={targetValue}
            setTargetValue={setTargetValue}
            errors={errors}
            setErrors={setErrors}
          />
        )}

        <TouchableOpacity style={GoalStyles.button} onPress={handleSubmit}>
          <Text style={GoalStyles.buttonText}>Submit</Text>
        </TouchableOpacity>
      </View>
      
  );
};

export default GoalForm;
