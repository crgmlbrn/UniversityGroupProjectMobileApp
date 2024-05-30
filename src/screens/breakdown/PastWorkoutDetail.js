/**
 * File: PastWorkoutDetails.js
 * Description: This is the PastWorkoutDetail.js File, Purpose is to create a 
 * field to be input as an excercise log to be viewed by the User
 * Author: Craig
 */
import React from "react";
import { View } from "react-native";
import ViewPastWorkout from "../../components/pastWorkout/viewPastWorkout";

const PastWorkoutDetail = ({route}) => {
    const {workout} = route.params;
    // const workout =  {
    //     title: 'Biceps only',
    //     date: '13/05/2024',
    //     description: "Most fun I've had this week",
    //     location: 'Pure Gym',
    //     exerciseList: [
    //         {title: 'Bicep curls', type: 'rt', sets: [{weight: '10', reps: '8'}, {weight: '10', reps: '8'}, {weight: '10', reps: '8'}]},
    //         {title: 'Running machine', type: 'cardio', distance: '1', time:'15', heartrate: '', calories: ''}
    //     ],
    // };

    return ( <View>
        <ViewPastWorkout workout={workout} />
    </View>);
}

export default PastWorkoutDetail;