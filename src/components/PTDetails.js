import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { Card } from 'react-native-elements';
import styles from '../styles/PTDetailsStyles';

// Mock personal trainer object for testing
const mockTrainer = {
  name: 'John Doe',
  location: 'New York',
  speciality: 'Strength Training',
  templates: 10,
  description: 'John is a certified personal trainer specializing in strength training and bodybuilding. He has helped numerous clients achieve their fitness goals through personalized workout plans and nutrition advice.',
};

const PTDetails = ({ trainer = mockTrainer }) => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{trainer.name}</Text>
      <Text style={styles.detail}>Location: {trainer.location}</Text>
      <Text style={styles.detail}>Speciality: {trainer.speciality}</Text>
      <Text style={styles.detail}>Number of Templates: {trainer.templates}</Text>
      <Text style={styles.detail}>Description: {trainer.description}</Text>
      
      {Array.from({ length: trainer.templates }).map((_, index) => (
        <Card containerStyle={styles.card} key={index}>
          <Text style={styles.cardTitle}>Template {index + 1}</Text>
        </Card>
      ))}
      <Text>This is the end of templates.</Text>
    </ScrollView>
  );
};

export default PTDetails;