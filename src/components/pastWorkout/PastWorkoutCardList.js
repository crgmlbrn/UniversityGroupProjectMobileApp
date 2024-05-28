import React from "react";
import { ScrollView, View } from "react-native";
import PastWorkoutCard from "./PastWorkoutCard";
import styles from "../../styles/PastWorkoutsStyles";

const PastWorkoutCardList = ({ navigation, workouts }) => {
    
    return (
        <View>
        <ScrollView style={styles.scrollContainer}>
        {workouts.map((workout, index) => (
            <PastWorkoutCard
                key={index}
                workout={workout}
                navigation={navigation}
                />

        ))}
        </ScrollView>
        </View>
    )
};

export default PastWorkoutCardList;