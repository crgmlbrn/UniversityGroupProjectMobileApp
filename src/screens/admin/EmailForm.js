import React, {useState} from 'react';
import {View, Text, TextInput, Button, StyleSheet} from 'react-native';
import sendEmail from '../../services/SendEmail';
import {fetchUsers} from '../../services/FirebaseAdmin';

const EmailForm = () => {
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleSendEmail = async () => {
    try {
      const users = await fetchUsers();
      const recipients = users.map(user => ({email: user.email}));
      await sendEmail(recipients, subject, message);
      alert('Email sent successfully to all users');
    } catch (error) {
      console.log(error);
      alert('Failed to send email');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Subject:</Text>
      <TextInput
        style={styles.input}
        value={subject}
        onChangeText={setSubject}
        placeholder="Enter subject"
      />
      <Text style={styles.label}>Message:</Text>
      <TextInput
        style={styles.textArea}
        value={message}
        onChangeText={setMessage}
        placeholder="Enter message"
        multiline
      />
      <Button title="Send Email to All Users" onPress={handleSendEmail} />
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
});

export default EmailForm;
