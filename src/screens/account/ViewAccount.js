/**
 * File: ViewAccount.js
 * Description: This is the ViewAccount.js File, Purpose is to view the account in the app. 
 * Author: Maulish & Ollie
 */

import React, { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { View, Text, Switch, ScrollView } from 'react-native';
import styles from '../../styles/ViewAccountStyles';
import {
  fetchUserDetails,
  updateNewsletterPreference,
} from '../../services/FirebaseDB';
import auth from '@react-native-firebase/auth';
import { logoutUser } from '../../services/FirebaseAuth';
import CustomAlert from '../../components/CustomAlert';
import Loading from '../../components/loading';
import AnimatedButton from '../../animations/AnimatedButton';

// Component to display user account details
const ViewAccount = ({ navigation }) => {
  // State variables for user data, alert visibility, and alert message
  const [userData, setUserData] = useState(null);
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');

  // Fetch user details when the screen is focused
  useFocusEffect(
    useCallback(() => {
      const getUserDetails = async () => {
        console.log('fetching details')
        try {
          const currentUser = auth().currentUser;
          if (currentUser) {
            const userDetails = await fetchUserDetails(currentUser.uid); // fetch user data from databse
            setUserData(userDetails);
          } else {
            console.log('asdasd');
            setAlertMessage('No user is logged in currently!');
            setAlertVisible(true);
            throw new Error('No user is logged in currently!');
          }
        } catch (error) {
          console.error('Error fetching user details:', error);
        }
      };

      getUserDetails();
    }, [])
  );

  // Handle newsletter subscription preference change
  const handleNewsLetterChange = async (value) => {
    try {
      const currentUser = auth().currentUser;
      if (currentUser) {
        await updateNewsletterPreference(currentUser.uid, value);
        setUserData((prevData) => ({ ...prevData, newsletter: value }));
      } else {
        console.log('No user is currently logged in');
      }
    } catch (error) {
      console.log('Error updating newsletter preference:', error);
    }
  };

  // Handle user logout
  const handleLogout = async () => {
    try {
      await logoutUser();
      navigation.navigate('Login');
    } catch (error) {
      console.error('Error logging out:', error);
      setAlertMessage('Failed to log out');
      setAlertVisible(true);
    }
  };

  // Render application status for becoming a personal trainer
  const renderPTApplicationStatus = () => {
    if (userData.role === 'PT') {
      return null;
    }

    if (userData.appliedForPT === true) {
      return <View>
        <View style={styles.separator} />
        <Text style={styles.apltext} testID='ptStatus'>Your application to become a personal trainer is under review.</Text>
        <View style={styles.separator} />
        </View>
    } 
    return (
      <AnimatedButton style={styles.button} containerStyle={styles.buttonContainer} onPress={() => navigation.navigate("PTDetailsForm")} testID='ptButton'>
        <Text style={styles.buttonText} testID='ptButtonLabel'>Apply to become Personal Trainer</Text>
      </AnimatedButton>
    );
  };

  // Render loading component if user data is not available
  if (!userData) {
    return (
      <Loading />
    );
  }

  // Render user account details
  return (
    <View style={styles.container}>
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>My Account</Text>
      <View style={styles.separator} />
      <Text style={styles.label} testID='emailLabel'>
        Email: <Text style={styles.detail} testID='userEmail'>{auth().currentUser.email}</Text>
      </Text>
      <Text style={styles.label} testID='nameLabel'>
        Name: <Text style={styles.detail} testID='userName'>{userData.name}</Text>
      </Text>
      <Text style={styles.label} testID='heightLabel'>
        Height: <Text style={styles.detail} testID='userHeight'>{userData.height}cm</Text>
      </Text>
      <Text style={styles.label} testID='weightLabel'>
        Weight: <Text style={styles.detail} testID='userWeight'>{userData.weight}kg</Text>
      </Text>
      <View style={styles.switchContainer}>
        <Text style={styles.label} testID='newsletterLabel'>Tick to receive Newsletter via email</Text>
        <Switch
          value={userData.newsletter}
          onValueChange={handleNewsLetterChange}
          testID='newsletterSwitch'
        />
      </View>
      <View style={styles.separator} />
      <AnimatedButton style={styles.button} containerStyle={styles.buttonContainer} onPress={() => navigation.navigate("ChangeUserDetails", { userDetails: userData, userEmail: auth().currentUser.email })} testID='userDetailsButton'>
        <Text style={styles.buttonText} testID='userDetailsButtonLabel'>Change your details</Text>
      </AnimatedButton>
      <AnimatedButton style={styles.button} containerStyle={styles.buttonContainer} onPress={() => navigation.navigate("ChangePassword")} testID='passwordButton'>
        <Text style={styles.buttonText} testID='passwordButtonLabel'>Change Password</Text>
      </AnimatedButton>
      {renderPTApplicationStatus()}
      
      <CustomAlert
        visible={alertVisible}
        message={alertMessage}
        testId={'alert'}
        onClose={() => setAlertVisible(false)}
      />
    </ScrollView>
    <View style={styles.logoutButtonContainer}>
        <AnimatedButton style={styles.button} containerStyle={styles.buttonContainer} onPress={handleLogout}>
          <Text style={styles.buttonText}>Logout</Text>
        </AnimatedButton>
      </View>
  </View>
  );
};

export default ViewAccount;
