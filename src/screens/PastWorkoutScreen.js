// Made by Craig and Harvey
// Purpose: To create a title that says Past Workouts to be viewed by the User
import React from "react";
import { Text, View, ScrollView } from "react-native";
import styles from "../styles/PastWorkoutsStyles";
import ShowCards from "../components/ShowCards";

const PastWorkoutScreen =() => {
    return (
    <View>
        <ScrollView>
            <Text style={styles.title}>Past Workouts</Text>
            <ShowCards />
        </ScrollView>
    </View>
    );
}

export default PastWorkoutScreen;