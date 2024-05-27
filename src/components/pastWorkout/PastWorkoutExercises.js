import React from "react";
import { View, Text } from "react-native";
import { styles } from "../../styles/PastWorkoutStyles.js";
import ViewWorkoutCardio from "./viewWorkoutCardio.js";
import ViewWorkoutResistance from "./viewWorkoutResistance.js";

const PastWorkoutExercises = ({ exercises }) => {
    const exerciseKeys = Object.keys(exercises);

    return (
        <View style={styles.items}>
            {exerciseKeys.map((key, index) => {
                const exercise = exercises[key];
                if (exercise.type === 'cardio') {
                    return <ViewWorkoutCardio key={key} exercise={exercise} num={index} />;
                } else if (exercise.type === 'resistance') {
                    return <ViewWorkoutResistance key={key} exercise={exercise} num={index} />;
                } else {
                    return <Text key={key}>Unknown exercise type</Text>;
                }
            })}
        </View>
    );
};

export default PastWorkoutExercises;
