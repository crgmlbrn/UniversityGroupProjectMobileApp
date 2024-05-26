// Made by Didrik
// Purpose: To create a component to be used in the Change Password function in the app. 
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import auth from '@react-native-firebase/auth';
import CustomAlert from '../components/CustomAlert';
import styles from '../styles/ChangePasswordStyles'


const ChangePassword = ({navigation}) => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');

  
  const handleChangePassword = async () => {
    if (newPassword !== confirmNewPassword) {
      setAlertMessage('New passwords do not match');
      setAlertVisible(true);
      return;
    }
    }

    return (
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Change Password</Text>
        <View style={styles.separator} />
        <TextInput
          placeholder="Current Password"
          value={currentPassword}
          onChangeText={setCurrentPassword}
          style={styles.input}
          secureTextEntry
        />
        <TextInput
          placeholder="New Password"
          value={newPassword}
          onChangeText={setNewPassword}
          style={styles.input}
          secureTextEntry
        />
        <TextInput
          placeholder="Confirm New Password"
          value={confirmNewPassword}
          onChangeText={setConfirmNewPassword}
          style={styles.input}
          secureTextEntry
        />
        <TouchableOpacity style={styles.button} onPress={handleChangePassword}>
          <Text style={styles.buttonText}>Change Password</Text>
        </TouchableOpacity>
        <CustomAlert
          visible={alertVisible}
          message={alertMessage}
          onClose={() => setAlertVisible(false)}
        />
      </ScrollView>
    );
  };
  
export default ChangePassword;
