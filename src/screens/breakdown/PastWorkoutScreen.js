// Made by Craig and Harvey
// Purpose: To create a title that says Past Workouts to be viewed by the User
import React from "react";
import { Text, View, ScrollView } from "react-native";
import styles from "../../styles/PastWorkoutsStyles";
import ShowCards from "../../components/pastWorkout/PastWorkoutCards";


const PastWorkoutScreen =({ navigation}) => {
    
    return (
    <View>
        <ScrollView>
            <Text style={styles.title}>Past Workouts</Text>
            <ShowCards navigation={navigation}/>
        </ScrollView>
    </View>
    );
}

export default PastWorkoutScreen;