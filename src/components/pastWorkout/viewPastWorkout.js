import React from "react";
import { View, Text, ScrollView } from "react-native";
import { styles } from "../../styles/PastWorkoutStyles";
import PastWorkoutExercises from "./PastWorkoutExercises";

const ViewPastWorkout = ({ workout }) => {
    console.log('Workout prop:', workout);

    if (!workout) {
        return <Text style={styles.sectionTitle}>No workout data available.</Text>;
    }
    return (
        <View style={styles.container}>
            <View style={styles.wrapper}>
                <View style={styles.sectionTitle}>
                    <Text style={styles.workoutName}>{workout.workoutName}</Text>
                    <Text style={styles.workoutDetails}>{workout["date"]}</Text>
                </View>
                <View style={styles.description}>
                    <Text style={styles.workoutDescription}>{workout["description"]}</Text>
                    <Text style={styles.workoutDetails}>{workout["location"]}</Text>
                </View>

                <ScrollView>
                    <PastWorkoutExercises exercises={workout["exercises"]} />
                </ScrollView>
            </View>
        </View>
    );
};

export default ViewPastWorkout;
