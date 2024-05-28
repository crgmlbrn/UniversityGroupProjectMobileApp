import React from "react";
import { View, Text } from "react-native";
import { styles } from "../../styles/PastWorkoutStyles";
import ViewExerciseList from "./ViewExerciseList";

const ViewPastWorkout = ({ workout }) => {
    console.log('Workout prop:', workout);

    if (!workout) {
        return <Text style={styles.sectionTitle}>No workout data available.</Text>;
    }
    return (
        <View style={styles.container}>
            <View style={styles.Wrapper}>
                <View style={styles.sectionTitle}>
                    <Text style={styles.workoutName}>{workout.workoutName}</Text>
                    <Text style={styles.workoutDetails}>{workout["date"]}</Text>
                </View>
                <View style={styles.description}>
                    <Text style={styles.workoutDescription}>{workout["description"]}</Text>
                    <Text style={styles.workoutDetails}>{workout["location"]}</Text>
                </View>

                    <ViewExerciseList exercises={workout.exerciseList} />
            </View>
        </View>
    );
};

export default ViewPastWorkout;
