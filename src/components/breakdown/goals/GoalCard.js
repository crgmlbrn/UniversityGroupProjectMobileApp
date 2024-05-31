/**
 * File: Goal.js
 * Description: This file contains the Goal component, which displays a goal's information in a card format and navigates to goal details on press.
 * Author: Hal
 */


import React from 'react';
import { Text, TouchableWithoutFeedback } from 'react-native';
import { Card, Divider } from 'react-native-elements';
import ProgressBar from 'react-native-progress-bar-horizontal';
import styles from '../../../styles/GoalCardStyles';

// Goal component receives a 'goal' object and 'navigation' prop
const Goal = ({ goal, navigation }) => {
  return (
    // TouchableWithoutFeedback component for handling press event
    <TouchableWithoutFeedback onPress={() => 
    navigation.navigate(
      'ViewGoalDetails',
      { goal: goal },
    )
    }>
      <Card containerStyle={styles.card}>
        <Text style={styles.cardTitle}>{goal.title}</Text>
        <Text style={styles.cardSubtitle}>Deadline: {goal.endDate}</Text>
        <Divider style={styles.divider} />
        <ProgressBar style={styles.pbar} progress={goal.progress/goal.targetValue}/>
        <Text style={styles.detail}>{goal.progress}/{goal.targetValue}</Text>
      </Card>
    </TouchableWithoutFeedback>
  );
};

export default Goal;
