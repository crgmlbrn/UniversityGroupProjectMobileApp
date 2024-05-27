import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { Card } from 'react-native-elements';
import styles from '../../styles/PTDetailsStyles';

// Mock personal trainer object for testing
// const mockTrainer = {
//     name: 'John Doe',
//     location: 'New York',
//     speciality: 'Strength Training',
//     templates: 7,
//     description: 'John is a certified personal trainer specializing in strength training and bodybuilding. He has helped numerous clients achieve their fitness goals through personalized workout plans and nutrition advice.',
// };

const PTDetails = ({route}) => {
    const {trainer} = route.params;
    return (
        <ScrollView>
            <ScrollView contentContainerStyle={styles.container}>
                <Text style={styles.title}>{trainer.name}</Text>
                <View style={styles.separator} />
                <View style={styles.detailContainer}>
                    <Text style={styles.label}>Location: <Text style={styles.detail}>{trainer.location}</Text></Text>
                    <Text style={styles.label}>Speciality: <Text style={styles.detail}>{trainer.speciality}</Text></Text>
                    {/* <Text style={styles.label}>Number of Templates: <Text style={styles.detail}>{trainer.templates}</Text></Text> */}
                    <Text style={styles.label}>Description: <Text style={styles.detail}>{trainer.description}</Text></Text>
                </View>
            </ScrollView>

            <ScrollView contentContainerStyle={styles.drawer}>
                <Text style={styles.drawerTitle}>Browse Templates</Text>
                {Array.from({ length: trainer.templates }).map((_, index) => (
                    <Card containerStyle={styles.card} key={index}>
                        <Text style={styles.cardTitle}>Template {index + 1}</Text>
                    </Card>
                ))}
                <Text>This is the end of templates.</Text>
            </ScrollView>
        </ScrollView>
    );
};

export default PTDetails;