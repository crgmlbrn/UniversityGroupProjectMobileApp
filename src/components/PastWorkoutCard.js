import React from "react";
import { View, Text, TouchableOpacity } from 'react-native';
import styles from "../styles/PastWorkoutsStyles";

const Card = ({workout, navigation}) => {


    const DisplayWorkout = () => {
        console.log('card pressed');
        navigation.navigate('PastWorkoutDetail', {workout: workout});
        
        
    }

    return (
        <View>
        <TouchableOpacity style={styles.card} onPress={() => 
            navigation.navigate('PastWorkoutDetails', {workout: workout})
        }>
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