import React, { useState } from "react";
import { View, Text } from "react-native";
import { Card } from 'react-native-elements';
import { styles } from '../../styles/PastWorkoutStyles.js';



const ViewWorkoutResistance = ({exercise, num}) => {
    return (
        <Card style={styles.card}>
            <View style={styles.name}>
                <Text style={styles.number}>{num+1}</Text>
                <Text style={styles.itemName}>{exercise.name}</Text>
            </View>
            <View style={styles.body}>
                {
                    console.log(exercise.weights)
                }{    
                    console.log(exercise.reps)
                }
                <Text style={styles.exerciseText}>Weights: {exercise.weights.join(', ')} kg</Text>
                <Text style={styles.exerciseText}>Reps: {exercise.reps.join(', ')}</Text>
            </View>
        </Card>
    )
}

export default ViewWorkoutResistance;