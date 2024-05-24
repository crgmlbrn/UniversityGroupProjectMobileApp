import React from 'react';
import { Text, ScrollView, View, StyleSheet } from 'react-native';
import PersonalTrainer from './PersonalTrainerCard';
import styles from '../styles/PTListStyles';


//test data until db connects
const PersonalTrainerList = (navigation) => {
  const trainers = [
    {
      name: 'John Doe',
      email: 'john.doe@example.com',
      speciality: 'Strength Training',
      workouts: 5,
      city: 'Newcastle'
    },
    {
      name: 'Jane Smith',
      email: 'jane.smith@example.com',
      speciality: 'Cardio',
      workouts: 7,
      city: 'Newcastle'
    },
    {
      name: 'Alex Johnson',
      email: 'alex.johnson@example.com',
      speciality: 'Yoga',
      workouts: 3,
      city: 'Newcastle'
    },
    {
    name: 'John Doe',
    email: 'john.doe@example.com',
    speciality: 'Strength Training',
    workouts: 5,
    city: 'Newcastle'
    },
    {
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    speciality: 'Cardio',
    workouts: 7,
    city: 'Newcastle'
    },
    {
    name: 'Alex Johnson',
    email: 'alex.johnson@example.com',
    speciality: 'Yoga',
    workouts: 3,
    city: 'Newcastle'
    }
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Discover Trainers</Text>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {trainers.map((trainer, index) => (
          <PersonalTrainer key={index} trainer={trainer} navigation={navigation}/>
        ))}
        <Text style={styles.footerMessage}>These is the end of the personal trainers list</Text>
      </ScrollView>
    </View>
  );
};



export default PersonalTrainerList;
