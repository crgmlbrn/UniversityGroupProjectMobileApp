// Created by Hal 180722370
//Component that shows key details of a goal object to the user, can be tapped on to navigate to another page that shows a detailed breakdown of the chosen goal
import React from 'react';
import { Text, TouchableWithoutFeedback } from 'react-native';
import { Card, Divider } from 'react-native-elements';
import ProgressBar from 'react-native-progress-bar-horizontal';
import styles from '../../../styles/GoalStyles';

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