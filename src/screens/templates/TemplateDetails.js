/**
 * File: TemplateDetails.js
 * Description: This is the TemplateDetails.js File, Purpose is to display the template details on the app. 
 * Author: Maulish & Ollie
 */

import React, {useState} from 'react';
import {View, Text, ScrollView, TouchableOpacity} from 'react-native';
import ViewExerciseList from '../../components/pastWorkout/ViewExerciseList';
import styles from '../../styles/TemplateDetailsStyles';
import auth from '@react-native-firebase/auth';
import {addTemplateToUser} from '../../services/FirebaseDB';
import CustomAlert from '../../components/CustomAlert';
import { deleteTemplate } from '../../services/FirebaseDB';

const TemplateDetails = ({route, navigation}) => {
  const {template, fromPT} = route.params;
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');

  const handleFollow = async () => {
    try {
      const currentUser = auth().currentUser;
      if (currentUser) {
        await addTemplateToUser(currentUser.uid, template);
        setAlertMessage('Template added successfully');
        setAlertVisible(true);
        
      } else {
        setAlertMessage('No user is currently logged in');
        setAlertVisible(true);
      }
    } catch (error) {
      console.log('Error adding template:', error);
      setAlertMessage('Failed to add template');
      setAlertVisible(true);
    }
  };

  const handleDelete = async () => {
    try {
      const currentUser = auth().currentUser;
      if (currentUser) {
        await deleteTemplate(currentUser.uid, template.id);
        setAlertMessage('Template deleted successfully');
        setAlertVisible(true);
        console.log('CURRENT ALERT MESSAGE: ', alertMessage, "VISIBLE: ", alertVisible)
      } else {
        throw new Error('No user is currently logged in');
      }
    } catch (error) {
      console.error('Error deleting template:', error);
      setAlertMessage("Error deleteing template please try again");
      setAlertVisible(true);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{template.title}</Text>
      <Text style={styles.description}>{template.description}</Text>
      <ViewExerciseList exercises={template.exerciseList} />

      {fromPT && (
        <TouchableOpacity style={styles.button} onPress={handleFollow}>
          <Text style={styles.buttonText}>Save Template</Text>
        </TouchableOpacity>
      )}

      {!fromPT && (
        <TouchableOpacity style={styles.button} onPress={handleDelete}>
          <Text style={styles.buttonText}>Delete Template</Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('LogWorkout', {template})}>
        <Text style={styles.buttonText}>Log as Workout</Text>
      </TouchableOpacity>
      <CustomAlert
        visible={alertVisible}
        message={alertMessage}
        onClose={() => {
          setAlertVisible(false);
          if(alertMessage === 'Template deleted successfully'){
            navigation.navigate('FindTemplates');
          }
        }}
      />
    </ScrollView>
  );
};

export default TemplateDetails;
