import React from "react";
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import styles from "../../styles/TemplateCardStyles";

const TemplateCard = ({ template }) => {
    const navigation = useNavigation();

    const DisplayWorkout = () => {
        navigation.navigate('TemplateDetails', { template });
    }

    return (
        <View>
            <TouchableOpacity style={styles.card} onPress={DisplayWorkout}>
                <View>
                    <Text style={styles.name}>{template.name}</Text>
                    <Text style={styles.description}>{template.description}</Text>
                </View>
            </TouchableOpacity>
        </View>
    );
}

export default TemplateCard;
