import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, TouchableOpacity } from 'react-native';
import {Picker} from '@react-native-picker/picker';
import {isMatch, isBefore, parse } from 'date-fns';
import CardioGoalForm from './CardioGoalForm';
import RTGoalForm from './RTGoalForm';
import TotalGoalForm from './TotalGoalForm';
import GoalStyles from '../styles/GoalStyles'; 

const GoalForm = () => {
  const [title, setTitle] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [targetExerciseType, setTargetExerciseType] = useState('');
  const [errors, setErrors] = useState({});

  const validate = (field, value) => {
    const newErrors = { ...errors };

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
        } else if (isBefore(parse(value, 'dd/MM/yyyy', new Date()), new Date())) {
          newErrors.endDate = 'Date needs to be after the current date';
        } else {
          delete newErrors.endDate;
        }
        break;
      case 'targetExerciseType':
        if (!value.trim()) {
          newErrors.targetExerciseType = 'Target exercise is required';
        } else {
          delete newErrors.targetExerciseType;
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
         ...validate('title', title),
         ...validate('endDate', endDate),
         ...validate('targetExerciseType', targetExerciseType),
        // ...validate('weight', weight),
      };
  
      if (Object.keys(newErrors).length === 0) {
        const userDetails = {
          title,
          startDate,
          endDate,              
          targetExerciseType
        };
        console.log('Submitting user details:', userDetails);
        onSubmit(userDetails);
      } else {
        setErrors(newErrors);
        console.log('Validation errors:', newErrors);
      }
    };

  return (
    <View style={GoalStyles.container}>
      <View style={GoalStyles.innerContainer}>
        <Text style={GoalStyles.cardTitle}>Input Form</Text>

        <Text style={GoalStyles.label}>Title:</Text>
        <TextInput
          style={GoalStyles.input}
          value={title}
          onChangeText={setTitle}
          onBlur={() => handleBlur('title', title)}
          placeholder="Enter title"
        />
        {errors.title && <Text style={GoalStyles.error}>{errors.title}</Text>}

        <Text style={GoalStyles.label}>Deadline:</Text>
        <TextInput
          style={GoalStyles.input}
          value={endDate}
          onChangeText={setEndDate}
          onBlur={() => handleBlur('endDate', endDate)}
          placeholder="DD/MM/YYYY"
        />
        {errors.endDate && <Text style={GoalStyles.error}>{errors.endDate}</Text>}

        <Text style={GoalStyles.label}>Target Exercise Type:</Text>
        <Picker
          selectedValue={targetExerciseType}
          style={GoalStyles.input}
          onValueChange={(itemValue) => setTargetExerciseType(itemValue)}
          onBlur={() => handleBlur('targetExerciseType', targetExerciseType)}
        >
          <Picker.Item label="Select exercise type" value='' />
          <Picker.Item label="Cardio" value="cardio" />
          <Picker.Item label="Resistance Training (RT)" value="rt" />
          <Picker.Item label="Total number of workouts" value="*" />
        </Picker>
        {errors.targetExerciseType && <Text style={GoalStyles.error}>{errors.targetExerciseType}</Text>}

        {targetExerciseType === 'cardio' && <CardioGoalForm />}
        {targetExerciseType === 'rt' && <RTGoalForm />}
        {targetExerciseType === '*' && <TotalGoalForm />}


        <TouchableOpacity style={GoalStyles.button} onPress={handleSubmit}>
          <Text style={GoalStyles.buttonText}>Submit</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default GoalForm;
