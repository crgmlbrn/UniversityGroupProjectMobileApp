/*
File: viewPastWorkout.js
Description: View details of a past workout. Title, Location, Description, and all the exercise.
Allows users to share past workouts through various social media installed on user's device like Instagram. 
Author: Maulish, Hal
*/ 
import React, { useRef } from 'react';
import { captureRef } from 'react-native-view-shot';
import Share from 'react-native-share';
import { View, Text, ScrollView } from 'react-native';
import { styles } from '../../styles/PastWorkoutStyles';
import ViewExerciseList from './ViewExerciseList';
import AnimatedButton from '../../animations/AnimatedButton';

const ViewPastWorkout = ({ workout }) => {
  console.log('Workout prop:', workout);

  const viewRef = useRef();
  const handleShare = async () => {
    try {
      const uri = await captureRef(viewRef.current, {
        format: 'png',
        quality: 0.8,
      });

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
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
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
        </View>
      </ScrollView>
      <View style={styles.buttonContainer}>
        <AnimatedButton
          style={styles.button}
          containerStyle={styles.buttonContainer}
          onPress={handleShare}>
          <Text style={styles.buttonText}>Share</Text>
        </AnimatedButton>
      </View>
    </View>
  );
};

export default ViewPastWorkout;
