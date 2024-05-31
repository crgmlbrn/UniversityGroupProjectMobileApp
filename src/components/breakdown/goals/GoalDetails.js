/*
 * File: GoalDetails.js
 * Description: This is the GoalDetails.js File, Purpose is to display the goal details to the user in the app. 
 * Author: Maulish, Hal
 */

import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import ProgressBar from 'react-native-progress-bar-horizontal';
import UpdateProgressForm from './UpdateProgressForm';
import styles from '../../../styles/GoalStyles';
import auth from '@react-native-firebase/auth';
import { deleteGoal } from '../../../services/FirebaseDB';
import CustomAlert from '../../CustomAlert';

// GoalDetails component receives a 'goal' object and 'navigation' prop
const GoalDetails = ({ goal, navigation }) => {
  // State variables for managing rendering of the UpdateProgressForm component and alert messages
  const [renderForm, setRenderForm] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertVisible, setAlertVisible] = useState(false);

  // Function to handle the deletion of a goal
  const handleDeleteGoal = async () => {
    try {
      const currentUser = auth().currentUser; // Get the current authenticated user
      if (currentUser) {
        await deleteGoal(currentUser.uid, goal.id); // Call deleteGoal function to delete the goal
        setAlertMessage('Goal deleted successfully'); // Set success message for alert
        setAlertVisible(true); // Show the alert
      } else {
        throw new Error('No user is currently logged in'); // Throw an error if no user is logged in
      }
    } catch (error) {
      setAlertMessage(error.message); // Set error message for alert
      setAlertVisible(true); // Show the alert
      console.error('Error deleting goal:', error);  // Log the error
    }
  };

  return (
    // ScrollView to enable scrolling if content exceeds the screen height
    <ScrollView contentContainerStyle={styles.container}>
      <View>
        <Text style={styles.title}>Goal Details</Text>

        <View style={styles.innerContainer}>
          <Text style={styles.title}>Title</Text>
          <Text style={styles.detail}>{goal.title}</Text>
        </View>

        <View style={styles.innerContainer}>
          <Text style={styles.title}>Start date</Text>
          <Text style={styles.detail}>{goal.startDate}</Text>
        </View>

        <View style={styles.innerContainer}>
          <Text style={styles.title}>Deadline</Text>
          <Text style={styles.detail}>{goal.endDate}</Text>
        </View>

        {goal.targetExercise !== '*' && (
          <View style={styles.innerContainer}>
            <Text style={styles.title}>Target exercise</Text>
            <Text style={styles.detail}>{goal.targetExercise}</Text>
          </View>
        )}

        <View style={styles.innerContainer}>
          <Text style={styles.title}>Target</Text>
          <Text style={styles.detail}>
            {goal.targetMetric}: {goal.targetValue}
          </Text>
        </View>

        <View>
          <Text style={styles.title}>Progress</Text>
          <ProgressBar
            style={styles.pbar}
            progress={goal.progress / goal.targetValue}
          />
        </View>

        <TouchableOpacity onPress={handleDeleteGoal} style={styles.button}>
          <Text style={styles.buttonText}>Delete Goal</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setRenderForm(true)}
          style={styles.button}>
          <Text style={styles.buttonText}>Update Progress</Text>
        </TouchableOpacity>

        {renderForm && (
          <UpdateProgressForm setRenderForm={setRenderForm} goal={goal} navigation={navigation} />
        )}
        <CustomAlert
          visible={alertVisible}
          message={alertMessage}
          onClose={() => {
            setAlertVisible(false);
            if(alertMessage === 'Goal deleted successfully'){
              navigation.navigate("ViewGoals");
            }
          }}
        />
      </View>
    </ScrollView>
  );
};

export default GoalDetails;
