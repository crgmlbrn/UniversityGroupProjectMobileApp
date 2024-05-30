/**
 * File: BreakdownBar.js
 * Description: This is the BreakdownBar.js file, purpose is to create a navigation screen for the app. 
 * Author: Harvey
 */

import React from "react";
import { View, TouchableOpacity, Text } from "react-native";
import { useRoute } from "@react-navigation/native";
import styles from "../../styles/BreakdownStyles";



const BreakdownBar = ({navigation}) => {
    const route = useRoute();

    return(
        <View style={styles.topbar}>
      <TouchableOpacity style={route.name==='Breakdown' ? styles.actbutton : styles.button} onPress={() => navigation.navigate('Breakdown')}>
        <Text style={styles.buttonText}>Breakdown</Text>
      </TouchableOpacity>
      <TouchableOpacity style={route.name==='ViewGoals' ? styles.actbutton : styles.button} onPress={() => navigation.navigate('ViewGoals')}>
        <Text style={styles.buttonText}>Goals</Text>
      </TouchableOpacity>
      <TouchableOpacity style={route.name==='PastWorkoutScreen' ? styles.actbutton : styles.button} onPress={() => navigation.navigate('PastWorkoutScreen')}>
        <Text style={styles.buttonText}>Past Workouts</Text>
      </TouchableOpacity>
      </View>
    )

}

export default BreakdownBar;