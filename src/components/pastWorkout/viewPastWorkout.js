/**
 * File: viewPastWorkouts.js
 * Description: This is the viewPastWorkout.js File, purpose is to view the past Workouts done by a user. 
 * Author: Harvey & Craig
 */
import React from "react";
import { View, Text, Button } from "react-native";
import { styles } from "../../styles/PastWorkoutStyles";
import ViewExerciseList from "./ViewExerciseList";

const ViewPastWorkout = ({ workout, onDelete }) => {
    console.log('Workout prop:', workout);

    if (!workout) {
        return <Text style={styles.sectionTitle}>No workout data available.</Text>;
    }
    
    return (
        <View style={styles.container}>
            <View style={styles.Wrapper}>
                <View style={styles.sectionTitle}>
                    <Text style={styles.workoutName}>{workout.title}</Text>
                    <Text style={styles.workoutDetails}>{workout.date}</Text>
                </View>
                <View style={styles.sectionTitle}>
                    <Text style={styles.workoutDescription}>{workout.description}</Text>
                    <Text style={styles.workoutDetails}>{workout.location}</Text>
                </View>
                <ViewExerciseList exercises={workout.exerciseList} />
                <View style={styles.buttonContainer}>
                    <Button title="Delete Workout" onPress={() => onDelete(workout.id)} />
                </View>
            </View>
        </View>
    );
};

export default ViewPastWorkout;
