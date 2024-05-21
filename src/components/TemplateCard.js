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
                <Text style={styles.description}>{template["description"]}</Text>
                <Text style={styles.creator}>created by: {template["creator"]}
                </Text>

            </View>
        </TouchableOpacity>
        </View>
    )
}

export default Card;