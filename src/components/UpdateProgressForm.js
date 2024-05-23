// Created by Hal 180722370
//Subcomponent to handle user input for new progress to be added to the relevant goal.
import React, {useState} from 'react';
import { View, Text, TextInput, TouchableOpacity} from 'react-native';
import GoalStyles from '../styles/GoalStyles'; 
const UpdateProgressForm = ({
  setRenderForm,
  goal}) => {
    const [newProgress, setNewProgress] = useState('')
    const [errors, setErrors] = useState({});

const validate = (field, value) => {
  const newErrors = { ...errors };

  switch (field) {
    case 'newProgress':
        if (!value.trim()) {
          newErrors.newProgress = 'Progress is required';
        } else if (isNaN(value) || value <= 0){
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

const handleSubmit = () => {
    const newErrors = {
       ...validate('newProgress', newProgress),
    };

    if (Object.keys(newErrors).length === 0) {
        setRenderForm(false);
      const updatedGoal = {
        title: goal.title,
        startDate: goal.startDate,
        endDate: goal.endDate,
        targetExerciseType: goal.targetExerciseType,
        targetExercise: goal.targetExercise,
        targetMetric: goal.targetMetric,
        targetValue: goal.targetValue,
        progress: parseFloat(goal.progress) + parseFloat(newProgress)
      };
      console.log('Updating goal progress:', updatedGoal);
    } else {
      setErrors(newErrors);
      console.log('Validation errors:', newErrors);
    }
  };

    return (
      <View style={GoalStyles.card}>
        <Text style={GoalStyles.label}>Add new progress:</Text>
        <TextInput
          style={GoalStyles.input}
          value={newProgress}
          onChangeText={setNewProgress}
          onBlur={() => handleBlur('newProgress', newProgress)}
          placeholder="Enter target value"
          keyboardType="numeric"
        />
        {errors.newProgress && <Text style={GoalStyles.error}>{errors.newProgress}</Text>}
        <TouchableOpacity style={GoalStyles.button} onPress={handleSubmit}>
          <Text style={GoalStyles.buttonText}>Submit</Text>
        </TouchableOpacity>
      </View>
    );
  };

export default UpdateProgressForm;