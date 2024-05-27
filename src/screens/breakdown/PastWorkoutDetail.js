// Made by Craig
// Purpose: Create a field to be input as an excercise log to be viewed by the User
import React from "react";
import { View } from "react-native";
import ViewPastWorkout from "../../components/pastWorkout/viewPastWorkout";

const PastWorkoutDetail = ({workout}) => {
    const workout2 = {
        workoutName: 'Chest, Shoulders, Bis',
        date: '2024-05-21',
        description: 'An intense workout focusing on chest, shoulders, and biceps.',
        location: 'Pure Gym',
        exercises: [
            { type: 'cardio', name: 'Treadmill', distance: 10, time: 10, heartRate: 10, calories: 10 },
            { type: 'resistance', name: 'Bench Press', weights: [24, 24, 22], reps: [8, 8, 10] }
        ]
    };

    return ( <View>
        <ViewPastWorkout workout={workout2} />
    </View>);
}

export default PastWorkoutDetail;