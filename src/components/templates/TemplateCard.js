/**
 * File: TemplateCard.js
 * Description: This is the TemplateCard.js File, Purpose is to display a template card on the app. 
 * Author: Maulish & Ollie
 */

import React from "react";
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import styles from "../../styles/TemplateCardStyles";

const TemplateCard = ({ template, fromPT, navigation }) => {
    // const navigation = useNavigation();



    return (
        <View>
            <TouchableOpacity style={styles.card} onPress={() => {navigation.navigate('TemplateDetails', { template, fromPT })}}>
                <View>
                    <Text style={styles.name}>{template.title}</Text>
                    <Text style={styles.description}>{template.description}</Text>
                </View>
            </TouchableOpacity>
        </View>
    );
}

export default TemplateCard;
