import React from "react";
import { ScrollView, View } from "react-native";
import templates from "../assests/templates.json"
import Card from "./TemplateCard";

const ShowTemplateCards = () => {
    
    return (
        <View>
        <ScrollView>
        {templates.map((template, index) => (
            <Card
                key={index}
                template={template}
                //navigation={navigation}
                />

        ))}
        </ScrollView>
        </View>
    )
};

export default ShowTemplateCards;