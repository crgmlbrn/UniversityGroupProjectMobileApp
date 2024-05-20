import React from "react";
import { Text, View, ScrollView } from "react-native";
//import data from "../assests/workouts.json"
//import Card from "../components/CarouselCard";
import styles from "../styles/PastWorkoutsStyles";

const PastWorkoutScreen =({navigation}) => {
    return (
    <View>
        <ScrollView>
             
            <Text style={styles.title}>Past Workouts</Text>
        </ScrollView>
    </View>
    );
}

export default PastWorkoutScreen;