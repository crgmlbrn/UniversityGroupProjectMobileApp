// Made by Oliver
// Purpose:  is part of a larger application and provides an interface 
// for viewing an activity breakdown, with the ability to navigate to a screen showing past workouts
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