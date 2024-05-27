import React from "react";
import { ScrollView, View } from "react-native";
import workouts from "../../assests/workouts.json"
import Card from "./PastWorkoutCard";
import styles from "../../styles/PastWorkoutsStyles";

const ShowCards = ({ navigation }) => {
    
    return (
        <View>
        <ScrollView style={styles.scrollContainer}>
        {workouts.map((workout, index) => (
            <Card
                key={index}
                workout={workout}
                navigation={navigation}
                />

        ))}
        </ScrollView>
        </View>
    )
};

export default ShowCards;