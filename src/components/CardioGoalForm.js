// CardioGoalForm.js
import React, {useState} from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import {Picker} from '@react-native-picker/picker';
import GoalStyles from '../styles/GoalStyles'; 
const CardioGoalForm = () => {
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

        <Picker
          selectedValue={targetMetric}
          style={GoalStyles.input}
          onValueChange={(itemValue) => setTargetMetric(itemValue)}
        >
          <Picker.Item label="Select metric" value="" />
          <Picker.Item label="Distance (km)" value="distance" />
          <Picker.Item label="Time (m)" value="time" />
        </Picker>
  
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

export default CardioGoalForm;