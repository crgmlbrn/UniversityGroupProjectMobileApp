/**
 * File: ViewCardioExercise.js
 * Description: This is the ViewCardioExercise.js File, Purpose is to view the Cardio Exercise done by a user. 
 * Author: Craig & Hal
 */
import React from "react";
import { View, Text } from "react-native";
import { Card } from 'react-native-elements';
import { styles } from '../../styles/PastWorkoutStyles.js';

const ViewCardioExercise = ({exercise, num}) => {
    return (
        <View style={styles.exerciseCard}>
            <View style={styles.name}>
                <Text style={styles.number}>{num+1}</Text>
                <Text style={styles.itemName}>{exercise.title}</Text>
            </View>
            <View style={styles.body}>
                <View style={styles.bodyRow}>
                    <Text style={styles.exerciseText}>Distance: {exercise.distance} km</Text>
                    <Text style={styles.exerciseText}>Time: {exercise.time} mins</Text>
                </View>
                <View style={styles.bodyRow}>
                    <Text style={styles.exerciseText}>Heart Rate: {exercise.heartrate} bpm</Text>
                    <Text style={styles.exerciseText}>Calories: {exercise.calories} kcal</Text>
                </View>
            </View>
        </View>
    )
}

export default ViewCardioExercise;