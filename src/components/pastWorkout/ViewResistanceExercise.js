/**
 * File: ViewResistanceExercise.js
 * Description: This is the ViewResistanceExercise.js File, purpose is to view Resistance Exercises done by the user
 * Author: Hal
 */
import React, { useState } from "react";
import { View, Text } from "react-native";
import { Card } from 'react-native-elements';
import { styles } from '../../styles/PastWorkoutStyles.js';



const ViewResistanceExercise = ({ exercise, num }) => {
    const weights = exercise.sets.map(set => set.weight);
    const reps = exercise.sets.map(set => set.reps);

    return (
        <View style={styles.exerciseCard}>
            <View style={styles.name}>
                <Text style={styles.number}>{num + 1}</Text>
                <Text style={styles.itemName}>{exercise.title}</Text>
            </View>
            <View style={styles.body}>
                <Text style={styles.exerciseText}>Weights: {weights.join(', ')} kg</Text>
                <Text style={styles.exerciseText}>Reps: {reps.join(', ')}</Text>
            </View>
        </View>
    );
}

export default ViewResistanceExercise;