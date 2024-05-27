import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Card, Divider } from 'react-native-elements';
import styles from '../../styles/PTCardStyles';
import { useNavigation } from '@react-navigation/native';

const PersonalTrainer = ({ trainer }) => {
  const navigation = useNavigation();
  console.log('Workout prop:', trainer);
  return (
    <View>
      <Text>Test</Text>
      {trainer ? (
        <TouchableOpacity onPress={()=> {navigation.navigate('PTDetails', {trainer})}}>
    <Card  containerStyle={styles.card}>
      <Text style={styles.title}>{trainer.name}</Text>
      <Divider style={styles.divider} />
      <Text style={styles.detail}>Email: {trainer.email}</Text>
      <Text style={styles.detail}>Speciality: {trainer.speciality}</Text>
      <Text style={styles.detail}>Number of Workouts: {trainer.workouts}</Text>
      <Text style={styles.detail}>City: {trainer.location}</Text>
      
    </Card>
    </TouchableOpacity>
     ) : (
      <Text>No trainer data</Text>
    )}
    </View>
  );
};



export default PersonalTrainer;
