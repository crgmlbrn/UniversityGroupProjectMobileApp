import React from "react";
import { View, Text, TouchableOpacity } from 'react-native';
import styles from "../styles/PastWorkoutsStyles";

const Card = ({workout}) => {

    const DisplayWorkout = () => {
        console.log('card pressed');
        
    }

    return (
        <View>
        <TouchableOpacity style={styles.card} onPress={() => DisplayWorkout()}>
            <View>
                <Text style={styles.name}>{workout["name"]}</Text>
                <Text style={styles.description}>{workout["location"]}</Text>
                <Text style={styles.description}>{workout['date']['day']}/{workout['date']['month']}/{workout['date']['year']}
                </Text>

            </View>
        </TouchableOpacity>
        </View>
    )
}

export default Card;