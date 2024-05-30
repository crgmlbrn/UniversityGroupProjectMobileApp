/**
 * File: TotalGoalForm.js
 * Description: This file contains the TotalGoalForm component, which handles user input specifically for a 'number of visits' related goal.
 * Author: Hal 180722370
 * 
 * Component: TotalGoalForm
 * @param {function} setTargetExercise - Function to set the target exercise state
 * @param {function} setTargetMetric - Function to set the target metric state
 * @param {string} targetValue - The target value for the goal
 * @param {function} setTargetValue - Function to set the target value state
 * @param {object} errors - Object containing validation error messages
 * @param {function} setErrors - Function to set the errors state
 * @returns {JSX.Element} The rendered TotalGoalForm component
 */


import React, {useEffect} from 'react';
import { View, Text, TextInput} from 'react-native';
import GoalStyles from '../../../styles/GoalStyles'; 
import { raisinBlack } from '../../../assests/colors';
const TotalGoalForm = ({
  setTargetExercise,
  setTargetMetric,
  targetValue,
  setTargetValue,
  errors,
  setErrors}) => {
  //useEffect here is used to set states back to null or set states to a value where there is no user input.
    useEffect(() =>{setTargetMetric('num'); setTargetExercise('*'); setTargetValue('')}, []);

const validate = (field, value) => {
  const newErrors = { ...errors };

  switch (field) {
    case 'targetValue':
        if (!value || !value.trim()) {
          newErrors.targetValue = 'Value is required';
        } else if (isNaN(value) || value <= 0){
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

const handleBlur = (field, value) => {
  validate(field, value);
};

    return (
      <View style={GoalStyles.card}>
        <Text style={GoalStyles.label}>Number of visits:</Text>
        <TextInput
          style={GoalStyles.input}
          value={targetValue}
          onChangeText={setTargetValue}
          onBlur={() => handleBlur('targetValue', targetValue)}
          placeholder="Enter target value"
          placeholderTextColor={raisinBlack}
          keyboardType="numeric"
        />
        {errors.targetValue && <Text style={GoalStyles.error}>{errors.targetValue}</Text>}
      </View>
    );
  };

export default TotalGoalForm;