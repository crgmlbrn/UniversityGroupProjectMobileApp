import React from "react";
import { View, Text, TouchableOpacity } from 'react-native';
import styles from "../styles/TemplateCardStyles";

const Card = ({template}) => {

    const DisplayWorkout = () => {
        console.log('card pressed');
        
    }

    return (
        <View>
        <TouchableOpacity style={styles.card} onPress={() => DisplayWorkout()}>
            <View>
                <Text style={styles.name}>{template["name"]}</Text>
                <Text style={styles.location}>{template["location"]}</Text>
                <Text style={styles.location}>{template['date']['day']}/{template['date']['month']}/{template['date']['year']}
                </Text>

            </View>
        </TouchableOpacity>
        </View>
    )
}

export default Card;