// Created by Hal 180722370
//Component that contains a list of goal cards, it takes in the list object of goals related to the user and maps each to a single card, displayed in a list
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