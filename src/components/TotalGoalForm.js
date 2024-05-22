// CardioGoalForm.js
import React, {useEffect} from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import GoalStyles from '../styles/GoalStyles'; 
const TotalGoalForm = ({targetExercise,
  setTargetExercise,
  targetMetric,
  setTargetMetric,
  targetValue,
  setTargetValue,
  errors,
  setErrors}) => {
  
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
          keyboardType="numeric"
        />
        {errors.targetValue && <Text style={GoalStyles.error}>{errors.targetValue}</Text>}
      </View>
    );
  };

export default TotalGoalForm;