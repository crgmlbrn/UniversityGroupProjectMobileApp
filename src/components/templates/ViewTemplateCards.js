/**
 * File: ViewTemplateCards.js
 * Description: This is the ViewTemplateCards.js File, Purpose is to render all the workout template cards.
 * Author: Harvey
 */

import React from "react";
import { ScrollView, View, Text } from "react-native";
import templates from "../../assests/templates.json"
import Card from "./TemplateCard";
import styles from "../../styles/TemplateCardStyles";

const ShowTemplateCards = ({templates, fromPT, navigation}) => {
    
    console.log('TEMPLATES PASSED IN LIST TEMPLATES: ', templates)
    return (
        <View style={styles.container}>
            <ScrollView style={styles.scrollContainer}>
            {templates.map((template, index) => (
                <Card
                    key={index}
                    template={template}
                    navigation={navigation}
                    fromPT={fromPT}
                    />

            ))}
            </ScrollView>
        </View>
    )
};

export default ShowTemplateCards;