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
                <Text style={styles.creator}>created by: {template["creator"]}</Text>
                {template["PT/shared"] &&  ( <>
                    <Text style={styles.follows}>followers: {template["followers"]}</Text>
                    <Text style={styles.follows}>completed {template["used"]} times in the last week</Text>
                    </>
                )}
                
                

            </View>
        </TouchableOpacity>
        </View>
    )
}

export default Card;