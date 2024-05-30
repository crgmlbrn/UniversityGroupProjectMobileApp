// Created by Hal 180722370
// Subcomponent to handle user input specifically for a 'cardio' related goal.
/**
 * File: CardioGoalForm.js
 * Description: This file contains the CardioGoalForm component, which handles user input for setting a cardio-related goal.
 * Author: Hal 180722370
 * 
 * Component: CardioGoalForm
 * @param {string} targetExercise - The exercise target input by the user
 * @param {function} setTargetExercise - Function to update the exercise target
 * @param {string} targetMetric - The metric selected by the user
 * @param {function} setTargetMetric - Function to update the selected metric
 * @param {string} targetValue - The value input by the user
 * @param {function} setTargetValue - Function to update the target value
 * @param {object} errors - Object containing validation errors
 * @param {function} setErrors - Function to update the errors object
 * @returns {JSX.Element} The rendered CardioGoalForm component
 */
import React, {useEffect} from 'react';
import { View, Text, TextInput} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import GoalStyles from '../../../styles/GoalStyles'; 
import { raisinBlack } from '../../../assests/colors';
const CardioGoalForm = (
    {targetExercise,
    setTargetExercise,
    targetMetric,
    setTargetMetric,
    targetValue,
    setTargetValue,
    errors,
    setErrors}) => {
//useEffect here is used to set values back to null so values are not carried over from other subcomponents.
      useEffect(() =>{setTargetMetric(''); setTargetExercise(''); setTargetValue('')}, []);

  const validate = (field, value) => {
    const newErrors = { ...errors };

    switch (field) {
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

        <Picker
          selectedValue={targetMetric}
          style={GoalStyles.input}
          onValueChange={(itemValue) => setTargetMetric(itemValue)}
          onBlur={() => handleBlur('targetMetric', targetMetric)}
        >
          <Picker.Item label="Select metric" value="" />
          <Picker.Item label="Distance (km)" value="distance" />
          <Picker.Item label="Time (m)" value="time" />
        </Picker>
        {errors.targetMetric && <Text style={GoalStyles.error}>{errors.targetMetric}</Text>}
  
        <TextInput
          style={GoalStyles.input}
          value={targetValue}
          onChangeText={setTargetValue}
          onBlur={() => handleBlur('targetValue', targetValue)}
          placeholder="Enter target value"
          keyboardType="numeric"
          placeholderTextColor={raisinBlack}
        />
        {errors.targetValue && <Text style={GoalStyles.error}>{errors.targetValue}</Text>}
      </View>
    );
  };

export default CardioGoalForm;