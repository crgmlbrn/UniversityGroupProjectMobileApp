import React from "react";
import { ScrollView, View } from "react-native";
import workouts from "../assests/workouts.json"
import Card from "./Card";

const ShowTemplateCards = () => {
    
    return (
        <View>
        <ScrollView>
        {workouts.map((workout, index) => (
            <Card
                key={index}
                workout={workout}
                //navigation={navigation}
                />

        ))}
        </ScrollView>
        </View>
    )
};

export default ShowTemplateCards;