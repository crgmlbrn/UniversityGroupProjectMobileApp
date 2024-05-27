import React from "react";
import { Text, View, ScrollView } from "react-native";
import styles from "../../styles/PastWorkoutsStyles";
import workouts from "../../assests/workouts.json"
import PastWorkoutCardList from "../../components/pastWorkout/PastWorkoutCardList";


const PastWorkoutScreen =({navigation}) => {
    
    return (
    <View>
        <ScrollView>
            <Text style={styles.title}>Past Workouts</Text>
            <PastWorkoutCardList navigation={navigation} workouts={workouts}/>
        </ScrollView>
    </View>
    );
}

export default PastWorkoutScreen;