/**
 * File: PersonalTrainerList.js
 * Description: This is the PersonalTrainerList.js File, purpose is to display a list of the personal trainers. 
 * Author: Maulish
 */

import React, {useState, useCallback} from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { Text, ScrollView, View, StyleSheet } from 'react-native';
import PersonalTrainer from './PersonalTrainerCard';
import styles from '../../styles/PTListStyles';
import { fetchPersonalTrainers } from '../../services/FirebaseDB';
import Loading from '../loading';


const PersonalTrainerList = ({navigation}) => {
  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading] = useState(true);

  // fetches the list of personal trainer when navigated to the screen everytyime.
  useFocusEffect(
    useCallback(()=> {
      const fetchData = async () => {
        try {
          const trainerList = await fetchPersonalTrainers(); // fetched data of personal trainers
          setTrainers(trainerList); // sets list of trainers
          console.log(trainerList);
        } catch (error) {
          console.error('Error fetching personal trainers:', error);
          Alert.alert('Error', 'Failed to fetch personal trainers');
        } finally {
          setLoading(false); // render once data received, loading screen unitl then
        }
      };
  
      fetchData();
    }, [])
  );

  if (loading) {
    return (
      <Loading />
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Discover Trainers</Text>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {trainers.map((trainer, index) => (
          <PersonalTrainer key={index} trainer={trainer} navigation={navigation}/>
        ))}
        <View style={styles.spacer} />
      </ScrollView>
    </View>
  );
};



export default PersonalTrainerList;
