/**
 * File: PTDetails.js
 * Description: This is the PTDetails.js File, purpose is to display the details for a personal trainer.
 * Author: Maulish & Craig
 */

import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { Card } from 'react-native-elements';
import styles from '../../styles/PTDetailsStyles';
import ShowTemplateCards from '../../components/templates/ViewTemplateCards';
import { te } from 'date-fns/locale';

// Mock personal trainer object for testing
// const mockTrainer = {
//     name: 'John Doe',
//     location: 'New York',
//     speciality: 'Strength Training',
//     templates: 7,
//     description: 'John is a certified personal trainer specializing in strength training and bodybuilding. He has helped numerous clients achieve their fitness goals through personalized workout plans and nutrition advice.',
// };

const PTDetails = ({route, navigation}) => {
    const {trainer, templates} = route.params;
    console.log("TEMPLATES RECEIVED AND PASSED BY PT DETAILS", templates);

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <ScrollView>
                <Text style={styles.title}>{trainer.name}</Text>
                <View style={styles.separator} />
                <Text style={styles.label}>Location: <Text style={styles.detail}>{trainer.location}</Text></Text>
                <Text style={styles.label}>Speciality: <Text style={styles.detail}>{trainer.speciality}</Text></Text>
                {/* <Text style={styles.label}>Number of Templates: <Text style={styles.detail}>{trainer.templates}</Text></Text> */}
                <Text style={styles.label}>Description: <Text style={styles.detail}>{trainer.description}</Text></Text>
            </ScrollView>
            <View style={styles.separator} />
            <ScrollView contentContainerStyle={styles.drawer}>
                <Text style={styles.drawerTitle}>Browse Templates</Text>
                
                    <ShowTemplateCards navigation={navigation} templates={templates} fromPT={true}/>
                
                
                <View styles={styles.spacer} />
            </ScrollView>
        </ScrollView>
    );
};

export default PTDetails;