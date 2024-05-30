/**
 * File: ViewExerciseList.js
 * Description: This is the ViewExerciseList.js File, Purpose is to view a list of exercises done by the user. 
 * Author: Hal, Craig & Harvey
 */

import React from "react";
import { View, Text, ScrollView } from "react-native";
import { styles } from "../../styles/PastWorkoutStyles.js";
import ViewCardioExercise from "./ViewCardioExercise.js";
import ViewResistanceExercise from "./ViewResistanceExercise.js";

const ViewExerciseList = ({ exercises }) => {
    console.log("LIST OF EXERCISE" + exercises);
    const exerciseKeys = Object.keys(exercises);

    return (
        <ScrollView>
        <View style={styles.items}>
            {exercises.map((exercise, index) => {
                
                //const exercise = exercises[key];
                if (exercise.type === 'cardio') {
                    
                    return <View key={index} style = {{marginBottom: 10}}>
                        <ViewCardioExercise exercise={exercise} key={index} num={index} />
                    </View>;
                } else if (exercise.type === 'rt') {
                    
                    return <View key={index} style = {{marginBottom: 10}}>
                    <ViewResistanceExercise exercise={exercise} key={index} num={index} />
                </View>;
                } else {
                    return <Text key={index}>Unknown exercise type</Text>;
                }
            })}
        </View>
        </ScrollView>
    );
};

export default ViewExerciseList;
