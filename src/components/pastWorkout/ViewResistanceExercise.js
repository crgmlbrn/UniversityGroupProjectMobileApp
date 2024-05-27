import React, { useState } from "react";
import { View, Text } from "react-native";
import { Card } from 'react-native-elements';
import { styles } from '../../styles/PastWorkoutStyles.js';



const ViewResistanceExercise = ({ exercise, num }) => {
    const weights = exercise.sets.map(set => set.weight);
    const reps = exercise.sets.map(set => set.reps);

    return (
        <Card style={styles.card}>
            <View style={styles.name}>
                <Text style={styles.number}>{num + 1}</Text>
                <Text style={styles.itemName}>{exercise.title}</Text>
            </View>
            <View style={styles.body}>
                <Text style={styles.exerciseText}>Weights: {weights.join(', ')} kg</Text>
                <Text style={styles.exerciseText}>Reps: {reps.join(', ')}</Text>
            </View>
        </Card>
    );
}

export default ViewResistanceExercise;