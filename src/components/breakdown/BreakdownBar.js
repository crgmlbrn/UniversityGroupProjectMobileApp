import React from "react";
import { View, TouchableOpacity, Text } from "react-native";
import styles from "../../styles/BreakdownStyles";


const BreakdownBar = ({navigation}) => {

    return(
        <View style={styles.topbar}>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Breakdown')}>
        <Text style={styles.buttonText}>Breakdown</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('ViewGoals')}>
        <Text style={styles.buttonText}>Goals</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('PastWorkoutScreen')}>
        <Text style={styles.buttonText}>Past Workouts</Text>
      </TouchableOpacity>
      </View>
    )

}

export default BreakdownBar;