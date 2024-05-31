/**
 * File: ViewTemplateScreen.js
 * Description: This is the ViewTemplateScreen.js File, Purpose is to load and display the templates onto the screen. 
 * Author: Maulish & Harvey
 */

import React, { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import {View, Text, TouchableOpacity} from 'react-native';
import ShowTemplateCards from '../../components/templates/ViewTemplateCards';
import PersonalTrainerList from '../../components/templates/PersonalTrainerList';
import auth from '@react-native-firebase/auth';
import { fetchTemplates } from '../../services/FirebaseDB';
import styles from '../../styles/ViewTemplateSyles';
import Loading from '../../components/loading';


const TemplateScreen = ({navigation}) => {
  const [showCards, setShowCards] = useState(true);
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  // fetch templates from database
  useFocusEffect(
    useCallback(() => {
      const loadTemplates = async () => {
        try {
          const currentUser = auth().currentUser;
          if (currentUser) {
            const fetchedTemplates = await fetchTemplates(currentUser.uid); // fetches templates from database
            setTemplates(fetchedTemplates); // sets list of templates
          } else {
            throw new Error('No user is currently logged in');
          }
        } catch (err) {
          setError(err.message);
          console.error('Error loading templates:', err);
        } finally {
          setLoading(false);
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
{/*       <View style={{marginVertical: 10}}>
        <Button
          title="Show Template Cards"
          onPress={() => setShowCards(true)}
        />
      </View>
      <View style={{marginVertical: 10}}>
        <Button
          title="Show Personal Trainer List"
          onPress={() => setShowCards(false)}
        />
      </View> */}
      <View style={styles.topbar}>
      
      <TouchableOpacity style={showCards===true ? styles.actbutton : styles.button} onPress={() => setShowCards(true)}>
        <Text style={styles.buttonText}>Templates</Text>
        
      </TouchableOpacity>
      <TouchableOpacity style={showCards===false ? styles.actbutton : styles.button} onPress={() => setShowCards(false)}>
        <Text style={styles.buttonText}>Find Personal Trainers</Text>
      </TouchableOpacity>
      </View >
      {showCards ? (
        <View style={styles.container}>
          <Text style={styles.title}>Your Templates</Text>
          <ShowTemplateCards navigation={navigation} templates={templates} fromPT={false} />
        </View>
      ) : (
        <PersonalTrainerList navigation={navigation} />
        
      )}
      
    </View>
  );
};

export default TemplateScreen;
