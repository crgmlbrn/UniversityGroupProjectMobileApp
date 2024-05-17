// UserDetailsForm.js
import React, { useState } from 'react';
import { View, Text, TextInput, Button, Switch, StyleSheet } from 'react-native';
import styles from '../styles/UserDetailsStyles';


const UserDetailsForm = ({ onSubmit }) => {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [newsletter, setNewsletter] = useState(true);

  const handleSubmit = () => {
    const userDetails = {
      name,
      age,
      height,
      weight,
      newsletter,
    };
    onSubmit(userDetails);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enter your details</Text>
      <TextInput
        placeholder="Name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />
      <TextInput
        placeholder="Age"
        value={age}
        onChangeText={setAge}
        style={styles.input}
        keyboardType="numeric"
      />
      <TextInput
        placeholder="Height"
        value={height}
        onChangeText={setHeight}
        style={styles.input}
        keyboardType="numeric"
      />
      <TextInput
        placeholder="Weight"
        value={weight}
        onChangeText={setWeight}
        style={styles.input}
        keyboardType="numeric"
      />
      <View style={styles.switchContainer}>
        <Text style={styles.label}>Receive Newsletters</Text>
        <Switch
          value={newsletter}
          onValueChange={setNewsletter}
        />
      </View>
      <Button
        title="Submit"
        onPress={handleSubmit}
        color="#007BFF"
      />
    </View>
  );
};



export default UserDetailsForm;
