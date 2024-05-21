// CardioGoalForm.js
import React, {useState} from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import GoalStyles from '../styles/GoalStyles'; 
const TotalGoalForm = () => {
    const [targetExercise, setTargetExercise] = useState('');
    const [targetMetric, setTargetMetric] = useState('');
    const [targetValue, setTargetValue] = useState('');
  
    return (
      <View style={GoalStyles.card}>
        <Text style={GoalStyles.label}>'Number of visits':</Text>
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

export default TotalGoalForm;