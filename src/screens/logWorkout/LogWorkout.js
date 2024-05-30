/**
 * File: LogWorkout.js
 * Description: This is the LogWorkout.js File, Purpose is to create a 
 * LogWorkout button for the user to record their excercises
 * Author: Craig
 */


import React from "react";
import { View, Text } from "react-native";
import RecordWorkout from "../../components/logWorkout/recordWorkout";

const LogWorkout = ({route, navigation, template}) => {
    return ( <View>
        <RecordWorkout navigation={navigation} route={route} template={template}/>
    </View>);
}

export default LogWorkout;