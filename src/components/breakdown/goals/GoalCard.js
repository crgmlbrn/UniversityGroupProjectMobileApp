/**
 * File: Goal.js
 * Description: This file contains the Goal component, which displays a goal's information in a card format and navigates to goal details on press.
 * Author: Hal
 * 
 * Component: Goal
 * @param {object} goal - Goal object containing goal information
 * @param {object} navigation - Navigation object to handle navigation between screens
 * @returns {JSX.Element} The rendered Goal component
 */


import React from 'react';
import { Text, TouchableWithoutFeedback } from 'react-native';
import { Card, Divider } from 'react-native-elements';
import ProgressBar from 'react-native-progress-bar-horizontal';
import styles from '../../../styles/GoalCardStyles';

const Goal = ({ goal, navigation }) => {
  return (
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
