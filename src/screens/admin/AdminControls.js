
/**
 * File: AdminControls.js
 * Description: This is the AdminControls.js File, Purpose is to create a navigation panel for all the other screens 
 * in the admin account
 * Author: Oliver 
 */

import React, { useState, useEffect } from 'react';
import { View, Text, ActivityIndicator, TouchableOpacity } from 'react-native';
import styles from '../../styles/AdminControlsStyles';
import { fetchUserDetails } from '../../services/FirebaseDB';
import auth from '@react-native-firebase/auth';
import CustomAlert from '../../components/CustomAlert';
import { logoutUser } from '../../services/FirebaseAuth'; // Import logoutUser function

const AdminControls = ({ navigation }) => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');

  useEffect(() => {
    const getUserDetails = async () => {
      try {
        const currentUser = auth().currentUser;
        if (currentUser) {
          const userDetails = await fetchUserDetails(currentUser.uid);
          setUserData(userDetails);
        } else {
          setAlertMessage('No user is logged in currently!');
          setAlertVisible(true);
          throw new Error('No user is logged in currently!');
        }
      } catch (error) {
        console.error('Error fetching user details:', error);
      } finally {
        setLoading(false);
      }
    };

    getUserDetails();
  }, []);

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

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text>Loading...</Text>
      </View>
    );
  }

  if (!userData) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Admin Dashboard</Text>
        <Text>No user data available.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Admin Dashboard</Text>
      <View style={styles.infoContainer}>
        <Text style={styles.label}>Name:</Text>
        <Text style={styles.value}>{userData.name}</Text>
      </View>
      <View style={styles.infoContainer}>
        <Text style={styles.label}>Email:</Text>
        <Text style={styles.value}>{userData.email}</Text>
      </View>
      <View style={styles.infoContainer}>
        <Text style={styles.label}>Role:</Text>
        <Text style={styles.value}>{userData.role}</Text>
      </View>
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('ViewUserList')}>
          <Text style={styles.buttonText}>View User List</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('SignUp', { isAdminSignup: true })}>
          <Text style={styles.buttonText}>Add New Admin</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('ChangePassword')}>
          <Text style={styles.buttonText}>Change Password</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('EmailForm')}>
          <Text style={styles.buttonText}>Send Emails</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={handleLogout}>
          <Text style={styles.buttonText}>Logout</Text>
        </TouchableOpacity>
      </View>
      <CustomAlert
        visible={alertVisible}
        message={alertMessage}
        onClose={() => setAlertVisible(false)}
      />
    </View>
  );
};

export default AdminControls;
