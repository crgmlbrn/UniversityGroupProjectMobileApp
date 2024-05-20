import React, {useState} from "react";
import {Text, View, ScrollView, TouchableOpacity, Button} from 'react-native';
import styles from "../styles/BreakdownStyles";
import ActivityBreakdown from "../components/ActivityBreakdown";

const Breakdown = ( {navigation}) => {

    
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
        {ActivityBreakdown()}

        <View style={styles.spacing} /> 
        <Button title= 'View Past Workouts' onPress={() => navigation.navigate('PastWorkouts')} />
        <View style={styles.spacing} /> 
        </View>
      </ScrollView>

    )
};

export default Breakdown;