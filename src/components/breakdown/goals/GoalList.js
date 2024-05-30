/**
 * File: GoalList.js
 * Description: This file contains the GoalList component, which displays a list of goal cards. It takes a list of goals related to the user and maps each to a single card.
 * Author: Hal 180722370
 * 
 * Component: GoalList
 * @param {Array} goals - Array of goal objects related to the user
 * @param {object} navigation - Navigation object to handle navigation between screens
 * @returns {JSX.Element} The rendered GoalList component
 */


import React from 'react';
import { Text, View, FlatList, ScrollView } from 'react-native';
import Goal from './GoalCard';
import styles from '../../../styles/GoalStyles';


//test data until db connects
const GoalList = ({ goals, navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Goals</Text>
      <ScrollView contentContainerStyle={styles.listContainer}>
        {goals.map((goal, index) => (
            <Goal key={index} goal={goal} navigation={navigation} />
          ))}
      </ScrollView>
    </View>
  );
};

export default GoalList;