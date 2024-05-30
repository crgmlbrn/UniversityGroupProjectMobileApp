/**
 * File: CustomAlert.js
 * Description: This is the CustomAlert.js File, purpose is to create a custom Alert for the app. 
 * Author: Maulish
 */

import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Modal from 'react-native-modal';
import styles from '../styles/CustomAlertStyles';

const CustomAlert = ({ visible, message, onClose }) => {
  return (
    <Modal
      isVisible={visible}
      animationIn="slideInUp"
      animationOut="slideOutDown"
      onBackdropPress={onClose}
      onBackButtonPress={onClose}
      style={styles.modal}
    >
      <View style={styles.alertContainer}>
        <Text style={styles.alertMessage}>{message}</Text>
        <TouchableOpacity style={styles.button} onPress={onClose}>
          <Text style={styles.buttonText}>OK</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

export default CustomAlert;
