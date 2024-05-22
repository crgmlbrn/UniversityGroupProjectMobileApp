// Created by Hal 180722370
//Subcomponent to handle user input specifically for a 'resistance training' related goal.
import React, {useEffect} from 'react';
import { View, Text, TextInput} from 'react-native';
import GoalStyles from '../styles/GoalStyles'; 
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
        />
        {errors.targetValue && <Text style={GoalStyles.error}>{errors.targetValue}</Text>}
        {setTargetMetric('weight')}
      </View>
    );
  };

export default RTGoalForm;