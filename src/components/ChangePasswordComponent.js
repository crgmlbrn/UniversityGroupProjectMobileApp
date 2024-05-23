// Made by Didrik
// Purpose: To create a component to be used in the Change Password function in the app. 
import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, TextInput, View, Text, Button } from 'react-native';
import styles from "../styles/ChangePasswordStyles";

const TextBox = () => {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const validatePasswords = () => {
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;

    if (!oldPassword || !newPassword || !confirmNewPassword) {
      setErrorMessage('All fields are required');
      return false;
    }
    if (!passwordRegex.test(newPassword)) {
      setErrorMessage('New password must be at least 6 characters long, include an uppercase letter, a lowercase letter, a number, and a special character');
      return false;
    }
    if (newPassword !== confirmNewPassword) {
      setErrorMessage('New passwords do not match');
      return false;
    }
    setErrorMessage('');
    return true;
  };

  const handleChangePassword = () => {
    if (validatePasswords()) {
      console.log('Passwords are valid, proceed with the change');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.box}>
        <TextInput
          style={styles.input}
          placeholder="Old Password"
          value={oldPassword}
          onChangeText={setOldPassword}
          secureTextEntry
        />
      </View>
      <View style={styles.box}>
        <TextInput
          style={styles.input}
          placeholder="New Password"
          value={newPassword}
          onChangeText={setNewPassword}
          secureTextEntry
        />
      </View>
      <View style={styles.box}>
        <TextInput
          style={styles.input}
          placeholder="Confirm New Password"
          value={confirmNewPassword}
          onChangeText={setConfirmNewPassword}
          onBlur={validatePasswords} 
          secureTextEntry
        />
      </View>
      {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}
      <Button title="Change Password" onPress={handleChangePassword} />
    </SafeAreaView>
  );
};

export default TextBox;
