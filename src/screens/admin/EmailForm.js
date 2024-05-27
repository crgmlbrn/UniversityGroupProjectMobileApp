import React, {useState} from 'react';
import {View, Text, TextInput, Button, StyleSheet} from 'react-native';
import sendEmail from '../../services/SendEmail';
import {fetchUsers} from '../../services/FirebaseAdmin';
import CustomAlert from '../../components/CustomAlert';

const EmailForm = () => {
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
        const recipients = users.map(user => ({email: user.email}));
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
    <View style={styles.container}>
      <Text style={styles.label}>Subject:</Text>
      <TextInput
        style={[styles.input, errors.subject && styles.inputError]}
        value={subject}
        onChangeText={setSubject}
        placeholder="Enter subject"
        onBlur={() => handleBlur('subject', subject)}
      />
      {errors.subject && <Text style={styles.error}>{errors.subject}</Text>}
      <Text style={styles.label}>Message:</Text>
      <TextInput
        style={[styles.input, errors.message && styles.inputError]}
        value={message}
        onChangeText={setMessage}
        placeholder="Enter message"
        multiline
        onBlur={() => handleBlur('message', message)}
      />
      {errors.message && <Text style={styles.error}>{errors.message}</Text>}
      <Button title="Send Email to All Users" onPress={handleSendEmail} />
      <CustomAlert
        visible={alertVisible}
        message={alertMessage}
        onClose={() => setAlertVisible(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  label: {
    fontSize: 18,
    marginVertical: 10,
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    paddingHorizontal: 10,
    marginBottom: 20,
  },
  textArea: {
    height: 100,
    borderColor: 'gray',
    borderWidth: 1,
    paddingHorizontal: 10,
    marginBottom: 20,
  },
  inputError: {
    borderColor: 'red',
  },
  error: {
    color: 'red',
    marginBottom: 10,
  },
});

export default EmailForm;
