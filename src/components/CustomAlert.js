/**
 * File: CustomAlert.js
 * Description: This is the CustomAlert.js File, purpose is to create a custom Alert for the app. 
 * Author: Maulish
 */

import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Modal from 'react-native-modal';
import styles from '../styles/CustomAlertStyles';

const CustomAlert = ({ visible, message, onClose, testId }) => {
  // custm alert using the Modal component
  return (
    <Modal
      isVisible={visible}
      animationIn="slideInUp"
      animationOut="slideOutDown"
      onBackdropPress={onClose}
      onBackButtonPress={onClose}
      style={styles.modal}
    >
      <View style={styles.alertContainer} testID={testId}>
        <Text style={styles.alertMessage} testID={`${testId}Label`}>{message}</Text>
        <TouchableOpacity style={styles.button} onPress={onClose} testID={`${testId}Button`}>
          <Text style={styles.buttonText} testID={`${testId}ButtonLabel`}>OK</Text> {/* Button to close alert */}
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

export default CustomAlert;
