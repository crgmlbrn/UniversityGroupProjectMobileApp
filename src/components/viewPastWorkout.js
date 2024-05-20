import React from "react";
import { View, Text, ScrollView } from "react-native";
import { styles } from "../styles/PastWorkoutStyles";

const ViewPastWorkout = ({workout}) => {
    return(
        <View style={styles.container}>
            <View style={styles.sectionTitle}>
                <Text style={styles.workoutName}>{workout.workoutName}</Text>
                <Text style={styles.workoutLocation}>{workout.location}</Text>
            </View>

            <ScrollView>

            </ScrollView>
        </View>
    );
}

export default ViewPastWorkout;