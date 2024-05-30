import React from "react";
import { View, Text, ScrollView } from "react-native";
import { styles } from "../../styles/PastWorkoutStyles.js";
import ViewCardioExercise from "./ViewCardioExercise.js";
import ViewResistanceExercise from "./ViewResistanceExercise.js";

const ViewExerciseList = ({ exercises }) => {
    console.log(exercises);
    const exerciseKeys = Object.keys(exercises);

    return (
        <ScrollView>
        <View style={styles.items}>
            {exerciseKeys.map((key, index) => {
                const exercise = exercises[key];
                if (exercise.type === 'cardio') {
                    return <ViewCardioExercise key={key} exercise={exercise} num={index} />;
                } else if (exercise.type === 'rt') {
                    return <ViewResistanceExercise key={key} exercise={exercise} num={index} />;
                } else {
                    return <Text key={key}>Unknown exercise type</Text>;
                }
            })}
        </View>
        </ScrollView>
    );
};

export default ViewExerciseList;
