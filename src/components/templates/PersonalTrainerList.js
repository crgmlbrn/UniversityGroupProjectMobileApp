import React, {useState, useCallback} from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { Text, ScrollView, View, StyleSheet } from 'react-native';
import PersonalTrainer from './PersonalTrainerCard';
import styles from '../../styles/PTListStyles';
import { fetchPersonalTrainers } from '../../services/FirebaseDB';


const PersonalTrainerList = ({navigation}) => {
  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading] = useState(true);


  useFocusEffect(
    useCallback(()=> {
      const fetchData = async () => {
        try {
          const trainerList = await fetchPersonalTrainers();
          setTrainers(trainerList);
          console.log(trainerList);
        } catch (error) {
          console.error('Error fetching personal trainers:', error);
          Alert.alert('Error', 'Failed to fetch personal trainers');
        } finally {
          setLoading(false);
        }
      };
  
      fetchData();
    }, [])
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Loading...</Text>
      </View>
    );
  }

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
