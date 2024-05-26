// Created by Hal 180722370
//Screen to display a list of goals related to the user, as well as a button that allows them to create a new goal. Will also contain some back end code to retrieve this list of
//goals from the database
import React from 'react';
import { Button, View, Text } from 'react-native';
import GoalStyles from '../styles/GoalStyles';
import GoalList from '../components/GoalList';


const ViewGoals= ({ navigation }) => {
  const goals = [
    {
        title: 'Swim 30km',
        targetType:'cumulativeTarget',
        targetExerciseType: 'cardio',
        targetExercise: 'Swimming',
        targetMetric: 'distance',
        startDate: '12/12/2026',
        endDate: '19/12/2026',
        targetValue: 30,
        progress:0.8
    },
    {
        title: 'Complete a 12km run',
        targetType:'singleTarget',
        targetExerciseType: 'cardio',
        targetExercise: 'Running',
        targetMetric: 'distance',
        deadline: '17/5/2024',
        targetValue: 12,
        progress: 9.8
    },
    {
        title: 'Complete an 85kg deadlift',
        targetType:'singleTarget',
        targetExerciseType: 'rt',
        targetExercise: 'Deadlift',
        targetMetric: 'weight',
        deadline: '23/9/2024',
        targetValue: 85,
        progress: 75
    }

  ]
 
  return (
    //list
    <View style={GoalStyles.container}>
        <Text title='Goals' style={GoalStyles.screenHeader}/>
        <Button title='Add new goal' onPress={()=> navigation.navigate('AddGoal')} style={GoalStyles.button}/>
        <GoalList goals={goals} navigation={navigation}/>
        <Button title= 'Back to Activity Breakdown' onPress={() => navigation.navigate('Breakdown')} />
    </View>
  );
}

export default ViewGoals;