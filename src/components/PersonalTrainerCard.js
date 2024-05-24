import React from 'react';
import { View, Text } from 'react-native';
import { Card, Divider } from 'react-native-elements';
import styles from '../styles/PTCardStyles';

const PersonalTrainer = ({ trainer }) => {
  console.log('Workout prop:', trainer);
  return (
    <View>
      <Text>Test</Text>
      {trainer ? (
    <Card containerStyle={styles.card}>
      <Text style={styles.title}>{trainer.name}</Text>
      <Divider style={styles.divider} />
      <Text style={styles.detail}>Email: {trainer.email}</Text>
      <Text style={styles.detail}>Speciality: {trainer.speciality}</Text>
      <Text style={styles.detail}>Number of Workouts: {trainer.workouts}</Text>
      <Text style={styles.detail}>City: {trainer.location}</Text>
    </Card>
     ) : (
      <Text>No trainer data</Text>
    )}
    </View>
  );
};



export default PersonalTrainer;
