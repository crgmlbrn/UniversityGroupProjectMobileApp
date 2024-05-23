import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import styles from '../styles/PTDetailsFormStyles'


const TrainerDetailsForm = ({ onSubmit }) => {
  const [location, setLocation] = useState('');
  const [speciality, setSpeciality] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!location.trim()) {
      newErrors.location = 'Location is required';
    }
    if (!speciality.trim()) {
      newErrors.speciality = 'Speciality is required';
    }
    if (!description.trim()) {
      newErrors.description = 'Description is required';
    }
    return newErrors;
  };

  const handleSubmit = () => {
    const newErrors = validate();
    if (Object.keys(newErrors).length === 0) {
      const trainerDetails = {
        location,
        speciality,
        description,
      };
      console.log('Submitting trainer details:', trainerDetails);
      //onSubmit(trainerDetails);
    } else {
      setErrors(newErrors);
      console.log('Validation errors:', newErrors);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.innerContainer}>
        <Text style={styles.title}>Enter Details</Text>
        <View style={styles.separator} />
        <TextInput
          placeholder="Location (City)"
          value={location}
          onChangeText={setLocation}
          placeholderTextColor="#808080"
          style={[styles.input, errors.location && styles.inputError]}
        />
        {errors.location && <Text style={styles.error}>{errors.location}</Text>}
        <TextInput
          placeholder="Speciality"
          value={speciality}
          onChangeText={setSpeciality}
          placeholderTextColor="#808080"
          style={[styles.input, errors.speciality && styles.inputError]}
        />
        {errors.speciality && <Text style={styles.error}>{errors.speciality}</Text>}
        <TextInput
          placeholder="Description"
          value={description}
          onChangeText={setDescription}
          placeholderTextColor="#808080"
          style={[styles.textArea, errors.description && styles.inputError]}
          multiline
          numberOfLines={4}
        />
        {errors.description && <Text style={styles.error}>{errors.description}</Text>}
        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Submit</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};


export default TrainerDetailsForm;