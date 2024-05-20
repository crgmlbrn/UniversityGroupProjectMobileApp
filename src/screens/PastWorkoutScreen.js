import React from "react";
import { Text, View, ScrollView } from "react-native";
//import data from "../assests/workouts.json"
//import Card from "../components/CarouselCard";
import styles from "../styles/PastWorkoutsStyles";

const PastWorkoutScreen =({navigation}) => {
    return (
    <View>
        <ScrollView>
{/*             {data.map((workout, index) => (
                <Card
                    key={index}
                    workout={workout}
                    navigation={navigation}
                    />

            ))} */}
            <Text style={styles.title}>Past Workouts</Text>
        </ScrollView>
    </View>
    );
}

export default PastWorkoutScreen;