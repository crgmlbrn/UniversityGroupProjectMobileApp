//title
//startDate
//endDate
//targetType                'singleTarget' 'cumulativeTarget'
//targetExerciseType        'cardio' 'rt' '*'
//targetExercise            user defined '*'
//targetMetric
//targetValue
//progress
import React, { useState } from 'react';
import { View, Text, TextInput, Button, Switch, TouchableOpacity, ScrollView } from 'react-native';
import styles from '../styles/GoalStyles';


const AddGoalForm = ({ onSubmit }) => {
    const [title, setTitle] = useState(''); //validate required
    const [startDate, setStartDate] = useState(''); //retreived, not shown to user
    const [endDate, setEndDate] = useState('');  //3 fields, each required, value
    const [targetType, setTargetType] = useState(''); //button
    const [targetExerciseType, setTargetExerciseType] = useState(''); //button
    const [targetExercise, setTargetExercise] = useState(''); //validate required
    const [targetMetric, setTargetMetric] = useState(''); //button
    const [targetValue, setTargetValue] = useState(''); //field
    const [progress, setProgress] = useState(''); //lol
    const [errors, setErrors] = useState({});
  
    const validate = (field, value) => {
      const newErrors = { ...errors };
  
      switch (field) {
        case 'name':
          if (!value.trim()) {
            newErrors.name = 'Name is required';
          } else if (!/^[a-zA-Z\s]+$/.test(value)) {
            newErrors.name = 'Name should only contain letters';
          } else {
            delete newErrors.name;
          }
          break;
        case 'age':
          if (!value.trim()) {
            newErrors.age = 'Age is required';
          } else if (isNaN(value) || value <= 0) {
            newErrors.age = 'Age should be a positive number';
          } else {
            delete newErrors.age;
          }
          break;
        case 'height':
          if (!value.trim()) {
            newErrors.height = 'Height is required';
          } else if (isNaN(value) || value <= 0) {
            newErrors.height = 'Height should be a positive number';
          } else {
            delete newErrors.height;
          }
          break;
        case 'weight':
          if (!value.trim()) {
            newErrors.weight = 'Weight is required';
          } else if (isNaN(value) || value <= 0) {
            newErrors.weight = 'Weight should be a positive number';
          } else {
            delete newErrors.weight;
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
        ...validate('name', name),
        ...validate('age', age),
        ...validate('height', height),
        ...validate('weight', weight),
      };
  
      if (Object.keys(newErrors).length === 0) {
        const userDetails = {
          title,
          startDate,
          endDate,
          targetType,                
          targetExerciseType,        
          targetExercise,            
          targetMetric,
          targetValue,
          progress
        };
        console.log('Submitting user details:', userDetails);
        onSubmit(userDetails);
      } else {
        setErrors(newErrors);
        console.log('Validation errors:', newErrors);
      }
    };
  
    return (
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.innerContainer}>
          <Text style={styles.title}>ENTER YOUR DETAILS</Text>
          <View style={styles.separator} />
          <TextInput
            placeholder="Name"
            value={name}
            onChangeText={setName}
            onBlur={() => handleBlur('name', name)}
            style={[styles.input, errors.name && styles.inputError]}
          />
          {errors.name && <Text style={styles.error}>{errors.name}</Text>}
          <TextInput
            placeholder="Age"
            value={age}
            onChangeText={setAge}
            onBlur={() => handleBlur('age', age)}
            style={[styles.input, errors.age && styles.inputError]}
            keyboardType="numeric"
          />
          {errors.age && <Text style={styles.error}>{errors.age}</Text>}
          <TextInput
            placeholder="Height"
            value={height}
            onChangeText={setHeight}
            onBlur={() => handleBlur('height', height)}
            style={[styles.input, errors.height && styles.inputError]}
            keyboardType="numeric"
          />
          {errors.height && <Text style={styles.error}>{errors.height}</Text>}
          <TextInput
            placeholder="Weight"
            value={weight}
            onChangeText={setWeight}
            onBlur={() => handleBlur('weight', weight)}
            style={[styles.input, errors.weight && styles.inputError]}
            keyboardType="numeric"
          />
          {errors.weight && <Text style={styles.error}>{errors.weight}</Text>}
          <View style={styles.switchContainer}>
            <Text style={styles.label}>Receive Newsletters</Text>
            <Switch
              value={newsletter}
              onValueChange={setNewsletter}
            />
          </View>
          <TouchableOpacity style={styles.button} onPress={handleSubmit}>
            <Text style={styles.buttonText}>Submit</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  };
  
export default AddGoalForm;