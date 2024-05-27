import React from "react";
import { View, Text, TouchableOpacity } from 'react-native';
import styles from "../../styles/PastWorkoutsStyles";

const PastWorkoutCard = ({workout, navigation}) => {



    return (
        <View>
        <TouchableOpacity style={styles.card} onPress={() => 
            navigation.navigate('PastWorkoutDetails', {workout: workout})
        }>
            <View>
                <Text style={styles.name}>{workout["workoutName"]}</Text>
                <Text style={styles.description}>{workout["location"]}</Text>
                <Text style={styles.description}>{workout['date']['day']}/{workout['date']['month']}/{workout['date']['year']}
                </Text>

            </View>
        </TouchableOpacity>
        </View>
    )
}

export default PastWorkoutCard;