/**
 * File: PersonalTrainerCard.js
 * Description: This is the PersonalTrainerCard.js File, Purpose is to create a card of a 
 * personal trainer to be displayed on the app. 
 * Author: Maulish
 */

import { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { View, Text, TouchableOpacity } from 'react-native';
import { Card, Divider } from 'react-native-elements';
import styles from '../../styles/PTCardStyles';
import { useNavigation } from '@react-navigation/native';
import { fetchTemplates } from '../../services/FirebaseDB';
import Loading from '../loading';

const PersonalTrainer = ({ navigation,  trainer }) => {
  const [loading, setLoading] = useState(true);
  const [templates, setTemplates] = useState([]);
  const [error, setError] = useState(null);

  // loads templates for each trainer
  useFocusEffect(
    useCallback(() => {
      const loadTemplates = async () => {
        try {
          
          if (trainer) {
            const fetchedTemplates = await fetchTemplates(trainer.id); // fetches the templates of the trainer from the database
            setTemplates(fetchedTemplates); // set list of templates
            console.log("TEMPLATES RECEIVED: ", templates);
          } else {
            throw new Error('No Trainer selected');
          }
        } catch (err) {
          setError(err.message);
          console.error('Error loading templates:', err);
        } finally {
          setLoading(false); // renders once data fetched, shows loading screen until then
        }
      };

      loadTemplates();
    }, [])
  );


  
  if (loading) {
    return (
      <Loading />
    );
  }

  if (error) {
    return (
      <View >
        <Text>{error}</Text>
      </View>
    );
  }
  
  return (
    <View>
      {trainer ? (
        <TouchableOpacity onPress={()=> {navigation.navigate('PTDetails', {trainer, templates})}}>
    <Card  containerStyle={styles.card}>
      <Text style={styles.title}>{trainer.name}</Text>
      <Divider style={styles.divider} />
      <Text style={styles.detail}>Email: {trainer.email}</Text>
      <Text style={styles.detail}>Speciality: {trainer.speciality}</Text>
      <Text style={styles.detail}>Number of Workouts: {Object.keys(templates).length}</Text>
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
