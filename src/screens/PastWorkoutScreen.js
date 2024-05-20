import React from "react";
import { Text, View, ScrollView } from "react-native";
//import data from "../assests/workouts.json"
//import Card from "../components/CarouselCard";
import styles from "../styles/PastWorkoutsStyles";
import ShowCards from "../components/ShowCards";

const PastWorkoutScreen =() => {
    return (
    <View>
        <ScrollView>
             <ShowCards />
            <Text style={styles.title}>Past Workouts</Text>
        </ScrollView>
    </View>
    );
}

export default PastWorkoutScreen;