
/**
 * File: PastWorkoutScreen.js
 * Description: This is the PastWorkoutScreen.js File, Purpose is to create a 
 * title that says Past Workouts to be viewed by the User
 * Author: Craig and Harvey
 */


import React, {useState, useCallback} from 'react';
import {useFocusEffect} from '@react-navigation/native';
import {Text, View, ScrollView} from 'react-native';
import styles from '../../styles/PastWorkoutsStyles';
// import workouts from '../../assests/workouts.json';
import BreakdownBar from '../../components/breakdown/BreakdownBar';
// import PastWorkoutCardList from '../../components/pastWorkout/PastWorkoutCardList';
import PastWorkoutCard from '../../components/pastWorkout/PastWorkoutCard';
import {fetchWorkouts} from '../../services/FirebaseDB';
import auth from '@react-native-firebase/auth';
import Loading from '../../components/loading';


const PastWorkoutScreen = ({navigation}) => {
  const [workouts, setWorkouts] = useState([]);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertVisible, setAlertVisible] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  // fetch user workouts everytime navigated to the screen
  useFocusEffect(
    useCallback(() => {
      const loadWorkouts = async () => {
        try {
          const currentUser = auth().currentUser;
          if (currentUser) {
            const fetchedWorkouts = await fetchWorkouts(currentUser.uid); // fetch list of workouts from user's doc in database
            setWorkouts(fetchedWorkouts); // set list of workouts
            console.log(workouts);
          } else {
            throw new Error('No user is currently logged in');
          }
        } catch (err) {
          setError(err.message);
          console.error('Error loading workouts:', err);
        } finally {
          setLoading(false); // set loading to false, once data received
        }
      };

      loadWorkouts();
    }, []),
  );

  if (loading) {
    return (
      <Loading />
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
        <BreakdownBar navigation={navigation}/>
        <ScrollView style={styles.scrollContainer}>
            <Text style={styles.title}>Past Workouts</Text>
            {workouts.map((workout, index) => (
            <PastWorkoutCard
                key={index}
                workout={workout}
                navigation={navigation}
                />

        ))}
        </ScrollView>
    </View>
  );
};

export default PastWorkoutScreen;
