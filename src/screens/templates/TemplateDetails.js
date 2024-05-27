import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import ViewExerciseList from '../../components/pastWorkout/ViewExerciseList';
import styles from '../../styles/TemplateDetailsStyles';

const TemplateDetails = ({ route }) => {
    //const { template } = route.params;
    const template =  {
        title: 'Biceps only',
        description: "Most fun I've had this week",
        exerciseList: [
            {title: 'Bicep curls', type: 'rt', sets: [{weight: '10', reps: '8'}, {weight: '10', reps: '8'}, {weight: '10', reps: '8'}]},
            {title: 'Running machine', type: 'cardio', distance: '1', time:'15', heartrate: '', calories: ''}
        ],
    }

    const handleFollow = () => {
        // Handle follow/unfollow logic
    };

    const handleLogWorkout = () => {
        // Handle log workout logic
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>{template.title}</Text>
            <Text style={styles.description}>{template.description}</Text>
            <ViewExerciseList exerciseList={template.exerciseList} />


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
