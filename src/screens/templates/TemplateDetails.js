import React, { useState } from 'react'; 
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import ViewExerciseList from '../../components/pastWorkout/ViewExerciseList';
import styles from '../../styles/TemplateDetailsStyles';
import auth from '@react-native-firebase/auth';
import { addTemplateToUser } from '../../services/FirebaseDB';
import CustomAlert from '../../components/CustomAlert';

const TemplateDetails = ({ route, navigation }) => {
    const { template, fromPT } = route.params;
    const [alertVisible, setAlertVisible] = useState(false);
    const [alertMessage, setAlertMessage] = useState('');

    const handleFollow = async () => {
        try {
            const currentUser = auth().currentUser;
            if (currentUser) {
              await addTemplateToUser(currentUser.uid, template);
              setAlertMessage("Template added successfully");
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

    const handleLogWorkout = () => {
        // Handle log workout logic
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>{template.title}</Text>
            <Text style={styles.description}>{template.description}</Text>
            <ViewExerciseList exercises={template.exerciseList} />

            {fromPT &&
            <TouchableOpacity style={styles.button} onPress={handleFollow}>
                <Text style={styles.buttonText}>Save Template</Text>
            </TouchableOpacity>
            }

            <TouchableOpacity style={styles.button} onPress={handleLogWorkout}>
                <Text style={styles.buttonText}>Log as Workout</Text>
            </TouchableOpacity>
            <CustomAlert
        visible={alertVisible}
        message={alertMessage}
        onClose={() => {
          setAlertVisible(false);
          
        }}
      />
        </ScrollView>
    );
};

export default TemplateDetails;
