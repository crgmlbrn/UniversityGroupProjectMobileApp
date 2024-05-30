// Made by Craig
// Purpose: To create a LogWorkout button for the user to record their excercises
import React from "react";
import { View, Text } from "react-native";
import RecordWorkout from "../../components/logWorkout/recordWorkout";

const LogWorkout = ({route, navigation, template}) => {
    return ( <View>
        <RecordWorkout navigation={navigation} route={route} template={template}/>
    </View>);
}

export default LogWorkout;