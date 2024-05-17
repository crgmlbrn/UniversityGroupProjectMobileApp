import React, { useState } from 'react';
import { View, Text, TextInput, Button, Switch, TouchableOpacity } from 'react-native';
import styles from '../styles/UserDetailsStyles';

const UserDetailsForm = ({ onSubmit }) => {
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [height, setHeight] = useState('');
    const [weight, setWeight] = useState('');
    const [newsletter, setNewsletter] = useState(true);
    const [errors, setErrors] = useState({});
  
    const validate = () => {
      const newErrors = {};
      if (!name.trim()) {
        newErrors.name = 'Name is required';
      } else if (!/^[a-zA-Z\s]+$/.test(name)) {
        newErrors.name = 'Name should only contain letters';
      }
      if (!age) {
        newErrors.age = 'Age is required';
      } else if (isNaN(age) || age <= 0) {
        newErrors.age = 'Age should be a positive number';
      }
      if (!height) {
        newErrors.height = 'Height is required';
      } else if (isNaN(height) || height <= 0) {
        newErrors.height = 'Height should be a positive number';
      }
      if (!weight) {
        newErrors.weight = 'Weight is required';
      } else if (isNaN(weight) || weight <= 0) {
        newErrors.weight = 'Weight should be a positive number';
      }
      return newErrors;
    };
  
    const handleSubmit = () => {
      const newErrors = validate();
      if (Object.keys(newErrors).length === 0) {
        const userDetails = {
          name,
          age,
          height,
          weight,
          newsletter,
        };
        console.log('Submitting user details:', userDetails);
        onSubmit(userDetails);
      } else {
        setErrors(newErrors);
        console.log('Validation errors:', newErrors);
      }
    };
  
    return (
      <View style={styles.container}>
        <Text style={styles.title}>ENTER YOUR DETAILS</Text>
        <TextInput
          placeholder="Name"
          value={name}
          onChangeText={setName}
          style={[styles.input, errors.name && styles.inputError]}
        />
        {errors.name && <Text style={styles.error}>{errors.name}</Text>}
        <TextInput
          placeholder="Age"
          value={age}
          onChangeText={setAge}
          style={[styles.input, errors.age && styles.inputError]}
          keyboardType="numeric"
        />
        {errors.age && <Text style={styles.error}>{errors.age}</Text>}
        <TextInput
          placeholder="Height"
          value={height}
          onChangeText={setHeight}
          style={[styles.input, errors.height && styles.inputError]}
          keyboardType="numeric"
        />
        {errors.height && <Text style={styles.error}>{errors.height}</Text>}
        <TextInput
          placeholder="Weight"
          value={weight}
          onChangeText={setWeight}
          style={[styles.input, errors.weight && styles.inputError]}
          keyboardType="numeric"
        />
        {errors.weight && <Text style={styles.error}>{errors.weight}</Text>}
        <View style={styles.switchContainer}>
          <Text style={styles.label}>Receive Newsletters</Text>
          <Switch
            value={newsletter}
            onValueChange={setNewsletter}
          />
        </View>
        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Submit</Text>
        </TouchableOpacity>
      </View>
    );
  };

export default UserDetailsForm;
