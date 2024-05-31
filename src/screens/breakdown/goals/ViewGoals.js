/**
 * File: ViewGoals.js
 * Description: This is the ViewGoals.js File, purpose is to display a screen of a list of goals related to 
 * the user.
 * Will also contain some back end code to retrieve this list of goals from the database. 
 * Author: Hal, Maulish
 */

import {Button, View, Text, TouchableOpacity} from 'react-native';
import React, {useState, useCallback} from 'react';
import { useFocusEffect } from '@react-navigation/native';
import GoalStyles from '../../../styles/GoalStyles';
import GoalList from '../../../components/breakdown/goals/GoalList';
import {fetchGoals} from '../../../services/FirebaseDB';
import auth from '@react-native-firebase/auth';
import BreakdownBar from '../../../components/breakdown/BreakdownBar';
import Loading from '../../../components/loading';

const ViewGoals = ({navigation}) => {
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);


  // fucntion to fetch goals from database everytime a user navigates to this screen
  useFocusEffect(
    useCallback(() => {
      const getGoals = async () => {
        try {
          const currentUser = auth().currentUser;
          if (currentUser) {
            const userGoals = await fetchGoals(currentUser.uid); // fetches goals from user's doc in database
            setGoals(userGoals); // set list of goals
          } else {
            throw new Error('No user is currently logged in');
          }
        } catch (error) {
          console.error('Error fetching goals:', error);
        } finally { 
          setLoading(false); // render loading screen until data is fetched, set to false once data received
        }
      };

      getGoals();
    }, [])
  );
  
  if (loading) {
    return (
      <Loading />
    );
  }

  return (
    <View>
      <BreakdownBar navigation={navigation}/>
    <View style={GoalStyles.container}>
      
      <Text title="Goals" style={GoalStyles.screenHeader} />
      

      <TouchableOpacity style={GoalStyles.button} onPress={() => navigation.navigate('AddGoal')}>
          <Text style={GoalStyles.buttonText}>ADD NEW GOAL</Text>
      </TouchableOpacity>

      {goals.length > 0 ? (
        <GoalList goals={goals} navigation={navigation} />
      ) : (
        <Text style={{color: 'grey'}}>No goals found</Text>
      )}
      
    </View>
    </View>
  );
};

export default ViewGoals;
