//Harvey Orskov 22031281
//displays information about a template in a card, the card can be clicked to 
//run DisplayWorkout which will display all information and functions to do with that template
//if a template has 'PT/shared' selected then a follow count and completed count is shown also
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
                
                {/* {template["PT/shared"] &&  ( <>
                    <Text style={styles.creator}>created by: {template["creator"]}</Text>
                    <Text style={styles.follows}>followers: {template["followers"]}</Text>
                    <Text style={styles.follows}>completed {template["used"]} times in the last week</Text>
                    </>
                )} */}
                
                

            </View>
        </TouchableOpacity>
        </View>
    )
}

export default Card;