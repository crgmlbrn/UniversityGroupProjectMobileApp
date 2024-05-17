import React, {useState} from "react";
import {Text, View, ScrollView, TouchableOpacity, Button} from 'react-native';
import Table from '../components/Table';
import PieChart from "../components/PieChart";
import styles from "../styles/BreakdownStyles";

const Breakdown = () => {

    const data  = ['Back Squat', 140, 'Run', 12, 'Bench press', '80-100kg', 65, ['Bench Press', 'Bicep Curl', 'Back Squat', 'Overhead Press', 'Chest Fly'], [10, 8, 6, 4, 2]];

    const [selectedOption, setSelectedOption] = useState('breakdown');
    const handleChange = (option) => {
  
    setSelectedOption(option);
    };

    return (
        <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.container}>
  
        <View style={styles.optionsContainer}>
          <TouchableOpacity
            style={[styles.optionButton, selectedOption === 'breakdown' && styles.selectedOption]}
            onPress={() => handleChange('breakdown')}>
              <Text style={styles.optionText}>Breakdown</Text>
            </TouchableOpacity>
            <TouchableOpacity
            style={[styles.optionButton, selectedOption === 'goals' && styles.selectedOption]}
            onPress={() => handleChange('goals')}>
              <Text style={styles.optionText}>Goals</Text>
            </TouchableOpacity>
           
        </View>

        <Text style={styles.title}>breakdown</Text>
        {PieChart(data)}
        <View style={styles.spacing} /> 
         
        {Table(data)}
        <View style={styles.spacing} /> 
        <View style={styles.spacing} /> 
        <Button title= 'View Past Workouts' onPress={() => console.log('Button was pressed!')} />
        <View style={styles.spacing} /> 
        </View>
      </ScrollView>

    )
};

export default Breakdown;