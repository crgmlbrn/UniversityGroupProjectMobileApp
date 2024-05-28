// Created by Hal 180722370
//Subcomponent to handle user input specifically for a 'number of visits' related goal.
import React, {useEffect} from 'react';
import { View, Text, TextInput} from 'react-native';
import GoalStyles from '../../../styles/GoalStyles'; 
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
          keyboardType="numeric"
        />
        {errors.targetValue && <Text style={GoalStyles.error}>{errors.targetValue}</Text>}
      </View>
    );
  };

export default TotalGoalForm;