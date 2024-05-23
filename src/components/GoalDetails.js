// Created by Hal 180722370
//Component that displays all of the attributes of a goal object, and gives the user buttons to delete the goal or update their progress
import React, {useState} from 'react';
import { View, Text, ScrollView, Button, TouchableOpacity } from 'react-native';
import ProgressBar from 'react-native-progress-bar-horizontal';
import UpdateProgressForm from './UpdateProgressForm';
import styles from '../styles/GoalStyles';

const GoalDetails = ({goal}) => {
  const [renderForm, setRenderForm] = useState(false);

  const handleDeleteGoal = ()=>{
    console.log('Deleting goal');
  }
    
    return (
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.innerContainer}>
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
  
          <View style={styles.innerContainer}>
            <Text style={styles.title}>Target exercise</Text>
            <Text style={styles.detail}>{goal.targetExercise}</Text>
          </View>
  
          <View style={styles.innerContainer}>
            <Text style={styles.title}>Target</Text>
            <Text style={styles.detail}>{goal.targetMetric}: {goal.targetValue}</Text>
          </View>
  
          <View style={styles.innerContainer}>
            <Text style={styles.title}>Progress</Text>
            <ProgressBar style={styles.pbar} progress={goal.progress/goal.targetValue}/>
          </View>

          <TouchableOpacity onPress={handleDeleteGoal} style={styles.button}>
            <Text style={styles.buttonText}>Delete Goal</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setRenderForm(true)} style={styles.button}>
            <Text style={styles.buttonText}>Update Progress</Text>
          </TouchableOpacity>

          {renderForm && <UpdateProgressForm setRenderForm={setRenderForm} goal={goal}/>}
        


        </View>
      </ScrollView>
    );
  };
export default GoalDetails;