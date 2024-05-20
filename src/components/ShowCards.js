import React from "react";
import { ScrollView, View } from "react-native";
import workout from "../assests/workouts.json"
//import Card from "../components/CarouselCard";

const ShowCards = () => {

    return (
        <View>
        <ScrollView>
        {workout.map((workout, index) => (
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