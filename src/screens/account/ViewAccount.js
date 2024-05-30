import React, { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { View, Text, Switch, ScrollView, TouchableOpacity } from 'react-native';
import styles from '../../styles/ViewAccountStyles';
import {
  fetchUserDetails,
  updateNewsletterPreference,
} from '../../services/FirebaseDB';
import auth from '@react-native-firebase/auth';
import { logoutUser } from '../../services/FirebaseAuth';
import CustomAlert from '../../components/CustomAlert';
import Loading from '../../components/loading';

const ViewAccount = ({ navigation }) => {
  const [userData, setUserData] = useState(null);
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');

  

  useFocusEffect(
    useCallback(() => {
      const getUserDetails = async () => {
        console.log('fetching details')
        try {
          const currentUser = auth().currentUser;
          if (currentUser) {
            const userDetails = await fetchUserDetails(currentUser.uid);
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

  const renderPTApplicationStatus = () => {
    if (userData.role === 'PT') {
      return null;
    }
    if (userData.appliedForPT === true) {
      return <Text testID='ptStatus'>Your application to become a personal trainer is under review.</Text>;
    } 
    return (
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("PTDetailsForm")} testID='ptButton'>
        <Text style={styles.buttonText} testID='ptButtonLabel'>Apply to become Personal Trainer</Text>
      </TouchableOpacity>
    );
  };

  if (!userData) {
    return (
      <Loading />
    );
  }

  return (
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
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("ChangeUserDetails", { userDetails: userData, userEmail: auth().currentUser.email })} testID='userDetailsButton'>
        <Text style={styles.buttonText} testID='userDetailsButtonLabel'>Change your details</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("ChangePassword")} testID='passwordButton'>
        <Text style={styles.buttonText} testID='passwordButtonLabel'>Change Password</Text>
      </TouchableOpacity>
      {renderPTApplicationStatus()}
      <TouchableOpacity style={styles.button} onPress={handleLogout} testID='logoutButton'>
        <Text style={styles.buttonText} testID='logoutButtonLabel'>Logout</Text>
      </TouchableOpacity>
      <CustomAlert
        visible={alertVisible}
        message={alertMessage}
        testId={'alert'}
        onClose={() => setAlertVisible(false)}
      />
    </ScrollView>
  );
};

export default ViewAccount;
