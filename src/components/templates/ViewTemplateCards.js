//Harvey Orskov 22031281
//renders all the workout template cards
import React from "react";
import { ScrollView, View, Text } from "react-native";
import templates from "../../assests/templates.json"
import Card from "./TemplateCard";
import styles from "../../styles/TemplateCardStyles";

const ShowTemplateCards = ({templates, fromPT, navigation}) => {
    
    console.log('TEMPLATES PASSED IN LIST TEMPLATES: ', templates)
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Your Templates</Text>
            <ScrollView style={styles.scrollContainer}>
            {templates.map((template, index) => (
                <Card
                    key={index}
                    template={template}
                    navigation={navigation}
                    fromPT={fromPT}
                    />

            ))}
            <View style={styles.spacing} />
            </ScrollView>
        </View>
    )
};

export default ShowTemplateCards;