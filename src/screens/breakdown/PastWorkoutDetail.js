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

    return ( <View>
        <ViewPastWorkout workout={workout} />
    </View>);
}

export default PastWorkoutDetail;