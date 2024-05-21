import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, TextInput, View, Text } from 'react-native';
import styles from "../styles/ChangePasswordStyles";

const TextBox = () => {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleNewPasswordChange = (password) => {
    setNewPassword(password);
    // Reset the error message when user starts typing again
    if (errorMessage) setErrorMessage('');
  };

  const handleConfirmNewPasswordChange = (password) => {
    setConfirmNewPassword(password);
    // Reset the error message when user starts typing again
    if (errorMessage) setErrorMessage('');
  };

  const validatePasswords = () => {
    if (newPassword !== confirmNewPassword) {
      setErrorMessage('New passwords do not match');
    } else {
      setErrorMessage('');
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
          onChangeText={handleNewPasswordChange}
          secureTextEntry
        />
      </View>
      <View style={styles.box}>
        <TextInput
          style={styles.input}
          placeholder="Confirm New Password"
          value={confirmNewPassword}
          onChangeText={handleConfirmNewPasswordChange}
          onBlur={validatePasswords} // Validate when the user leaves the input field
          secureTextEntry
        />
      </View>
      {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}
    </SafeAreaView>
  );
};

export default TextBox;
