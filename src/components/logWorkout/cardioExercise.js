/**
 * File: cardioExcercise.js
 * Description: This is the cardioExcercise.js File, purpose is to allow the user to create new cardio excercise.
 * Author: Craig, Hal & Maulish 
 */

import React, { useState } from "react";
import { View, Text, Alert, TextInput, TouchableOpacity } from "react-native";
import { styles } from '../../styles/TrackingStyles.js';
import { raisinBlack } from "../../assests/colors.js";

const CardioExercise = ({exercise, num, updateExercise, errors, setErrors, handleRemoveExercise}) => {
    const [localErrors, setLocalErrors] = useState({});

    const handleChange = (field, value) => {
        //Creates a new exercise with the relevant field updated with the new value, this is then passed to the above updateExercise function to replace the old exercise object in exerciseList
        const updatedExercise = { ...exercise, [field]: value };
        updateExercise(updatedExercise);
    };

    const validate = (field, value) => {
        const newLocalErrors = {...localErrors};
        const newErrors = {...errors};
    
        switch (field) {
          case 'exerciseTitle':
            if (!value.trim()) {
              newLocalErrors.exerciseTitle = 'Title is required';
            } else {
              delete newErrors.exerciseTitle;
              delete newLocalErrors.exerciseTitle;
            }
            break;
          case 'distance':
            if (!value.trim()) {
              newLocalErrors.distance = 'Distance is required';
            } else if (isNaN(value) || value <= 0) {
              newLocalErrors.distance = 'Distance must be a number greater than 0';
            } else {
              delete newErrors.distance;
              delete newLocalErrors.distance;
            }
            break;
          case 'time':
            if (exercise.heartrate && (isNaN(exercise.heartrate) || exercise.heartrate <= 0)) {
              newLocalErrors.time = 'Time must be a number greater than 0';
            } else {
              delete newErrors.time;
              delete newLocalErrors.time;
            }
            break;
          case 'heartrate':
            if (value.trim() && (isNaN(value) || value <= 0)) {
                newLocalErrors.heartrate = 'Heart rate must be a number greater than 0';
            } else {
                delete newErrors.heartrate;
                delete newLocalErrors.heartrate;
            }
            break;
          case 'calories':
            if (value.trim() && (isNaN(value) || value <= 0)) {
                newLocalErrors.calories = 'Calories burnt must be a number greater than 0';
            } else {
                delete newErrors.calories;
                delete newLocalErrors.calories;
            }
            break;
          default:
            break;
        }
    
        setLocalErrors(newLocalErrors);
        setErrors(newErrors);
        return newLocalErrors;
      };
    
      const handleBlur = (field, value) => {
        validate(field, value);
      };

    return (
        <View style={styles.exerciseCard}>
            <View style={styles.name}>
                <Text style={styles.number}>{num + 1}</Text>
                <TextInput style={styles.itemName}  onChangeText={(text) => handleChange('title', text)} placeholderTextColor={raisinBlack} placeholder={'Cardio Exercise'}  value={exercise.title} onBlur={() => handleBlur('exerciseTitle', exercise.title)}/>
                <TouchableOpacity onPress={handleRemoveExercise} style={styles.minus}>
                  <Text style={styles.buttonLabel}>-</Text>
                </TouchableOpacity>
            </View>
            <View style={styles.body}>
                <View style={styles.bodyRow}>
                    <TextInput style={styles.input} onChangeText={(text) => handleChange('distance', text)} placeholderTextColor={raisinBlack} placeholder={'Distance (Km)'} keyboardType="numeric" value={exercise.distance} onBlur={() => handleBlur('distance', exercise.distance)}/>
                    <TextInput style={styles.input} onChangeText={(text) => handleChange('time', text)} placeholderTextColor={raisinBlack} placeholder={'Time (min)'} keyboardType="numeric" value={exercise.time} onBlur={() => handleBlur('time', exercise.time)}/>
                </View>
                <View style={styles.bodyRow}>
                    <TextInput style={styles.input} onChangeText={(text) => handleChange('heartrate', text)} placeholderTextColor={raisinBlack} placeholder={'Heart Rate (bpm)'} keyboardType="numeric" value={exercise.heartrate} onBlur={() => handleBlur('heartrate', exercise.heartrate)}/>
                    <TextInput style={styles.input} onChangeText={(text) => handleChange('calories', text)} placeholderTextColor={raisinBlack} placeholder={'Calories Burnt (Kcal)'} keyboardType="numeric" value={exercise.calories} onBlur={() => handleBlur('calories', exercise.calories)}/>
                </View>
            </View>
            {localErrors.exerciseTitle && <Text style={styles.error}>{localErrors.exerciseTitle}</Text>}
            {localErrors.distance && <Text style={styles.error}>{localErrors.distance}</Text>}
            {localErrors.time && <Text style={styles.error}>{localErrors.time}</Text>}
            {localErrors.heartrate && <Text style={styles.error}>{localErrors.heartrate}</Text>}
            {localErrors.calories && <Text style={styles.error}>{localErrors.calories}</Text>}
        </View>
    )
}

export default CardioExercise;