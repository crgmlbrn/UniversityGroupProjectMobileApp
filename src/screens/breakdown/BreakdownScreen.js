// Made by Oliver
// Purpose:  is part of a larger application and provides an interface 
// for viewing an activity breakdown, with the ability to navigate to a screen showing past workouts
import React, {useState} from "react";
import {Text, View, ScrollView, TouchableOpacity, Button} from 'react-native';
import { useNavigation } from "@react-navigation/native";
import styles from "../../styles/BreakdownStyles";
import ActivityBreakdown from "../../components/breakdown/ActivityBreakdown";
import BreakdownBar from "../../components/breakdown/BreakdownBar";

const Breakdown = ( ) => {

    const navigation = useNavigation();
    const [selectedOption, setSelectedOption] = useState('breakdown');
    const handleChange = (option) => {
  
    setSelectedOption(option);
    };

    return (


      <View style={styles.container}>


      <BreakdownBar navigation={navigation}/>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        


        
        

        


        
        
        <Text style={styles.title}>breakdown</Text>
        
        
        {ActivityBreakdown()}

        <View style={styles.spacing} /> 
        
        <View style={styles.spacing} /> 
        
      </ScrollView>
      </View>

    )
};

export default Breakdown;