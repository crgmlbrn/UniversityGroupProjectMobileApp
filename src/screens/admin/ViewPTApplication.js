/**
 * File: ViewPTApplication.js
 * Description: This is the ViewPTApplication.js File, purpose is to allow the admin to view personal trainer applications. 
 * Author: Maulish
 */

import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { approvePTApplication, rejectPTApplication } from '../../services/FirebaseDB';
import CustomAlert from '../../components/CustomAlert';
import styles from '../../styles/ViewPTApplicationStyles'

const PTApplicationScreen = ({ route, navigation }) => {
  const { user } = route.params;
  const [alertVisible, setAlertVisible] = React.useState(false);
  const [alertMessage, setAlertMessage] = React.useState('');

  const handleApprove = async () => {
    try {
      await approvePTApplication(user.id);
      setAlertMessage('PT application approved successfully');
      setAlertVisible(true);

    } catch (error) {
      console.error('Error approving PT application:', error);
      setAlertMessage('Failed to approve PT application');
      setAlertVisible(true);
    }
  };

  const handleReject = async () => {
    try {
      await rejectPTApplication(user.id);
      setAlertMessage('PT application rejected');
      setAlertVisible(true);
      
    } catch (error) {
      console.error('Error rejecting PT application:', error);
      setAlertMessage('Failed to reject PT application');
      setAlertVisible(true);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>PT Application</Text>
      <View style={styles.separator} />
      <Text style={styles.detailLabel}>Name:</Text>
      <Text style={styles.detail}>{user['name']}</Text>
      <Text style={styles.detailLabel}>Description:</Text>
      <Text style={styles.detail}>{user['description']}</Text>
      <Text style={styles.detailLabel}>Speciality:</Text>
      <Text style={styles.detail}>{user['speciality']}</Text>
      <Text style={styles.detailLabel}>Location:</Text>
      <Text style={styles.detail}>{user['location']}</Text>
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.approveButton} onPress={handleApprove}>
          <Text style={styles.buttonText}>Approve</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.rejectButton} onPress={handleReject}>
          <Text style={styles.buttonText}>Reject</Text>
        </TouchableOpacity>
      </View>
      <CustomAlert
        visible={alertVisible}
        message={alertMessage}
        onClose={() => {setAlertVisible(false);
            navigation.navigate("ViewUserList");
        }}
      />
    </ScrollView>
  );
};


export default PTApplicationScreen;
