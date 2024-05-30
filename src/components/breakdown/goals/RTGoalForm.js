/**
 * File: RTGoalForm.js
 * Description: This file contains the RTGoalForm component, which handles user input specifically for a 'resistance training' related goal.
 * Author: Hal 180722370
 * 
 * Component: RTGoalForm
 * @param {string} targetExercise - The exercise targeted for the resistance training goal
 * @param {function} setTargetExercise - Function to set the target exercise state
 * @param {function} setTargetMetric - Function to set the target metric state
 * @param {string} targetValue - The target value for the goal
 * @param {function} setTargetValue - Function to set the target value state
 * @param {object} errors - Object containing validation error messages
 * @param {function} setErrors - Function to set the errors state
 * @returns {JSX.Element} The rendered RTGoalForm component
 */


import React, {useEffect} from 'react';
import { View, Text, TextInput} from 'react-native';
import GoalStyles from '../../../styles/GoalStyles'; 
import { raisinBlack } from '../../../assests/colors';
const RTGoalForm = (
  {targetExercise,
  setTargetExercise,
  setTargetMetric,
  targetValue,
  setTargetValue,
  errors,
  setErrors}) => {
//useEffect here is used to set states back to null or set states to a value where there is no user input.
  useEffect(() =>{setTargetMetric('weight'); setTargetExercise(''); setTargetValue('')}, []);

const validate = (field, value) => {
  const newErrors = { ...errors };

  switch (field) {
    case 'targetExercise':
        if (!value || !value.trim()) {
          newErrors.targetExercise = 'Exercise is required';
        } else {
          delete newErrors.targetExercise;
        }
      break;
    case 'targetValue':
        if (!value || !value.trim()) {
          newErrors.targetValue = 'Weight is required';
        } else if (isNaN(value) || value <= 0){
          newErrors.targetValue = 'Weight must be a number greater than 0';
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

const handleBlur = (field, value) => {
  validate(field, value);
};

    return (
      <View style={GoalStyles.card}>
        <Text style={GoalStyles.label}>Exercise:</Text>
        <TextInput
          style={GoalStyles.input}
          value={targetExercise}
          onChangeText={setTargetExercise}
          onBlur={() => handleBlur('targetExercise', targetExercise)}
          placeholder="Enter target exercise"
          placeholderTextColor={raisinBlack}
        />
        {errors.targetExercise && <Text style={GoalStyles.error}>{errors.targetExercise}</Text>}
        <Text style={GoalStyles.label}>Weight:</Text>
        <TextInput
          style={GoalStyles.input}
          value={targetValue}
          onChangeText={setTargetValue}
          onBlur={() => handleBlur('targetValue', targetValue)}
          placeholder="Enter target weight"
          keyboardType="numeric"
          placeholderTextColor={raisinBlack}
        />
        {errors.targetValue && <Text style={GoalStyles.error}>{errors.targetValue}</Text>}
      </View>
    );
  };

export default RTGoalForm;