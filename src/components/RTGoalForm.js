// CardioGoalForm.js
import React, {useState} from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import {Picker} from '@react-native-picker/picker';
import GoalStyles from '../styles/GoalStyles'; 
const RTGoalForm = () => {
    const [targetExercise, setTargetExercise] = useState('');
    const [targetMetric, setTargetMetric] = useState('');
    const [targetValue, setTargetValue] = useState('');
  
    return (
      <View style={GoalStyles.card}>
        <Text style={GoalStyles.label}>Exercise:</Text>
        <TextInput
          style={GoalStyles.input}
          value={targetExercise}
          onChangeText={setTargetExercise}
          placeholder="Enter target exercise"
        />
        <Text style={GoalStyles.label}>'Weight:</Text>
        <TextInput
          style={GoalStyles.input}
          value={targetValue}
          onChangeText={setTargetValue}
          placeholder="Enter target value"
          keyboardType="numeric"
        />
      </View>
    );
  };

export default RTGoalForm;