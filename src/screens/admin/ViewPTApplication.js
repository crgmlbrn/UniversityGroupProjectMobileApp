import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { updateUserDetails } from './FirebaseDB';
import CustomAlert from '../../components/CustomAlert';
import styles from '../../styles/ViewPTApplicationStyles'

const PTApplicationScreen = ({ route, navigation }) => {
  const { user } = route.params;
  const [alertVisible, setAlertVisible] = React.useState(false);
  const [alertMessage, setAlertMessage] = React.useState('');

  const handleApprove = async () => {
   
  };

  const handleReject = async () => {
  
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
        onClose={() => setAlertVisible(false)}
      />
    </ScrollView>
  );
};


export default PTApplicationScreen;
