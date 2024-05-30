/**
 * File: viewPastWorkouts.js
 * Description: This is the viewPastWorkout.js File, purpose is to view the past Workouts done by a user. 
 * Author: Harvey & Craig
 */
import React, {useRef} from "react";
import { captureRef } from 'react-native-view-shot';
import Share from 'react-native-share';
import { View, Text, Button, Button } from "react-native";
import { styles } from "../../styles/PastWorkoutStyles";
import ViewExerciseList from "./ViewExerciseList";

const ViewPastWorkout = ({ workout, onDelete }) => {
    console.log('Workout prop:', workout);

    const viewRef = useRef();
    const handleShare = async () => {
        try {
          // Capture the screenshot
          const uri = await captureRef(viewRef.current, {
            format: 'png',
            quality: 0.8,
          });
    
          // Share the screenshot
          const shareOptions = {
            title: 'Share Workout',
            message: 'Check out my workout!',
            url: uri,
            type: 'image/png',
          };
    
          await Share.open(shareOptions);
        } catch (error) {
          console.error('Error sharing screenshot:', error);
        }
      };

    if (!workout) {
        return <Text style={styles.sectionTitle}>No workout data available.</Text>;
    }
    
    return (
        <View style={styles.container} ref={viewRef}>
            <View style={styles.Wrapper}>
                <View style={styles.sectionTitle}>
                    <Text style={styles.workoutName}>{workout.title}</Text>
                    <Text style={styles.workoutDetails}>{workout.date}</Text>
                </View>
                <View style={styles.sectionTitle}>
                    <Text style={styles.workoutDescription}>{workout.description}</Text>
                    <Text style={styles.workoutDetails}>{workout.location}</Text>
                </View>
                <ViewExerciseList exercises={workout.exerciseList} />
                <View style={styles.buttonContainer}>
                    <Button title="Delete Workout" onPress={() => onDelete(workout.id)} />
                </View>
            </View>
            <Button title="Share" onPress={handleShare}/>
        </View>
    );
};

export default ViewPastWorkout;
