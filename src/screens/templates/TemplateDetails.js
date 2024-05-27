import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import styles from '../../styles/TemplateDetailsStyles';

const TemplateDetails = ({ route }) => {
    const { template } = route.params;

    const handleFollow = () => {
        // Handle follow/unfollow logic
    };

    const handleLogWorkout = () => {
        // Handle log workout logic
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>{template.name}</Text>
            <Text style={styles.description}>{template.description}</Text>

            <TouchableOpacity style={styles.button} onPress={handleFollow}>
                <Text style={styles.buttonText}>Follow/Unfollow Workout</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={handleLogWorkout}>
                <Text style={styles.buttonText}>Log as Workout</Text>
            </TouchableOpacity>
        </ScrollView>
    );
};

export default TemplateDetails;
