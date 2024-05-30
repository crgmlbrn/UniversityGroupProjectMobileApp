/**
 * File: EmailForm.js
 * Description: This is the EmailForm.js File, purpose is to create an email form in the admin account where the admin can
 * send a message to all the users of the app. 
 * Author: Maulish
 */

import React, {useState} from 'react';
import {View, Text, TextInput, TouchableOpacity, ScrollView} from 'react-native';
import sendEmail from '../../services/SendEmail';
import {fetchUsers} from '../../services/FirebaseAdmin';
import CustomAlert from '../../components/CustomAlert';
import styles from '../../styles/EmailFormStyles';
import { raisinBlack } from '../../assests/colors';

const EmailForm = ({navigation}) => {
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');

  const validate = (field, value) => {
    const newErrors = {...errors};

    switch (field) {
      case 'subject':
        if (!value) {
          newErrors.subject = 'Subject cannot be empty';
        } else{
          delete newErrors.subject
        }
        break;
      case 'message':
        if (!value) {
          newErrors.message = 'Message cannot be empty';
        } else{
          delete newErrors.message
        }
        break;
      default:
        break;
    }

    setErrors(newErrors);
    return newErrors;
  };

  const handleBlur = (field, value) => {
    validate(field, value);
  };

  const handleSendEmail = async () => {
    const newErrors = {
      ...validate('subject', subject),
      ...validate('message', message),
    };

    if (Object.keys(newErrors).length === 0) {
      try {
        const users = await fetchUsers();
        const recipients = users.filter(user => user.newsletter === true && user.email).map(user => ({email: user.email}));
        console.log(recipients);
        await sendEmail(recipients, subject, message);
        setAlertMessage('Email sent successfully to all users');
        setAlertVisible(true);
      } catch (error) {
        console.log(error);
        setAlertMessage('Failed to send email');
        setAlertVisible(true);
      }
    } else {
      setErrors(newErrors);
      console.log('Validation errors:', newErrors);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.innerContainer}>
      <Text style={styles.title}>SEND EMAIL</Text>
      <View style={styles.separator} />
      <Text style={styles.label}>Subject:</Text>
      <TextInput
        style={[styles.input, errors.subject && styles.inputError]}
        value={subject}
        onChangeText={setSubject}
        placeholder="Enter subject"
        placeholderTextColor={raisinBlack}
        onBlur={() => handleBlur('subject', subject)}
      />
      {errors.subject && <Text style={styles.error}>{errors.subject}</Text>}
      <View style={styles.separator} />
      <Text style={styles.label}>Message:</Text>
      <TextInput
        style={[styles.textArea, errors.message && styles.inputError]}
        value={message}
        onChangeText={setMessage}
        placeholder="Enter message"
        placeholderTextColor={raisinBlack}
        multiline
        onBlur={() => handleBlur('message', message)}
      />
      {errors.message && <Text style={styles.error}>{errors.message}</Text>}
      <TouchableOpacity style={styles.button} onPress={handleSendEmail}>
        <Text style={styles.buttonText}>Send Email to All Users</Text>
      </TouchableOpacity>
      <CustomAlert
        visible={alertVisible}
        message={alertMessage}
        onClose={() => {
          setAlertVisible(false);
          navigation.navigate("AdminControls")
        }}
      />
      </View>
    </ScrollView>
  );
};


export default EmailForm;
