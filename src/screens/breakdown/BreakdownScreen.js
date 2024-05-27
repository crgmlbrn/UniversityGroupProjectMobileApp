import React, {useState} from "react";
import {Text, View, ScrollView, TouchableOpacity, Button} from 'react-native';
import { useNavigation } from "@react-navigation/native";
import styles from "../../styles/BreakdownStyles";
import ActivityBreakdown from "../../components/breakdown/ActivityBreakdown";

const Breakdown = ( ) => {

    const navigation = useNavigation();
    const [selectedOption, setSelectedOption] = useState('breakdown');
    const handleChange = (option) => {
  
    setSelectedOption(option);
    };

    return (
      
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.container}>
        


        <Text style={styles.title}>breakdown</Text>
        <Button title= 'Goals' onPress={() => navigation.navigate('ViewGoals')} />
        {ActivityBreakdown()}

        <View style={styles.spacing} /> 
        <Button title= 'View Past Workouts' onPress={() => navigation.navigate('PastWorkoutScreen')} />
        <View style={styles.spacing} /> 
        </View>
      </ScrollView>

    )
};

export default Breakdown;