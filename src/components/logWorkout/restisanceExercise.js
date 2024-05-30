/**
 * File: restisanceExercise.js
 * Description: This is the resistance Excercise File, purpose is create fields specific to resistance exercises
 * Author: Hal & Craig
 */

import React, { useState } from "react";
import { View, Text, TextInput, Alert, TouchableOpacity } from "react-native";
import { styles } from '../../styles/TrackingStyles.js';
import { raisinBlack } from "../../assests/colors.js";



const ResistanceExercise = ({exercise, num, updateExercise, errors, setErrors, handleRemoveExercise}) => {
    const [localErrors, setLocalErrors] = useState({});
    const handleChange = (field, value) => {
        //As in CardioExercise, used to change a field of an exercise (in this case only title)
        const updatedExercise = { ...exercise, [field]: value };
        updateExercise(updatedExercise);
    };

    const handleSetChange = (index, field, value) => {
        //Creates a temporary variable of sets of the relevant exercise, retrieves relevant set, and updates the value stored in the given field
        //Then passes new set value to the exercise, then up to updateExercise to update the relevant exercise in Exercise list
        const updatedSets = [...exercise.sets];
        updatedSets[index] = { ...updatedSets[index], [field]: value };
        const updatedExercise = { ...exercise, sets: updatedSets };
        updateExercise(updatedExercise);
    };

    const handleAddSet = () => {
        //Creates a new set object, then appends it to the end of the current sets in a new temporary copy variable, updates using updateExercise
        if (exercise.sets.length < 3) {
            const newSet = { reps: '', weight: '' };
            const updatedExercise = { ...exercise, sets: [...exercise.sets, newSet] };
            updateExercise(updatedExercise);
        }
    };

    const handleRemoveSet = () => {
         //Removes the last element of sets in a temporary copy variable, updates using updateExercise
        if (exercise.sets.length > 1) {
            const updatedSets = exercise.sets.slice(0, -1);
            const updatedExercise = { ...exercise, sets: updatedSets };
            updateExercise(updatedExercise);
        }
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
          case 'reps':
            if (!value.trim()) {
              newLocalErrors.reps = 'Repetitions is required for each set';
            } else if (isNaN(value) || value <= 0) {
              newLocalErrors.reps = 'Repititions must be a number greater than 0 for each set';
            } else {
              delete newErrors.reps;
              delete newLocalErrors.reps;
            }
            break;
          case 'weight':
            if (!value.trim()) {
              newLocalErrors.weight = 'Weight is required for each set';
            } else if (isNaN(value) || value <= 0) {
              newLocalErrors.weight = 'Weight must be a number greater than 0 for each set';
            } else {
              delete newErrors.weight;
              delete newLocalErrors.weight;
            }
            break;
          default:
            break;
        }
        setErrors(newErrors);
        setLocalErrors(newLocalErrors);
        return newLocalErrors;
      };
    
      const handleBlur = (field, value) => {
        validate(field, value);
      };

    return (
        <View style={styles.exerciseCard}>
            <View style={styles.name}>
                <Text style={styles.number}>{num+1}</Text>
                <TextInput style={styles.itemName} onChangeText={(text) => handleChange('title', text)} value={exercise.title} placeholderTextColor={raisinBlack} placeholder={'Resistance Exercise Name'} onBlur={() => handleBlur('exerciseTitle', exercise.title)} />
                <TouchableOpacity onPress={handleRemoveExercise} style={styles.minus}>
                  <Text style={styles.buttonLabel}>-</Text>
                </TouchableOpacity>
            </View>
            <View style={styles.body}>
                <View style={styles.bodyRow}>
                    <TouchableOpacity onPress={handleAddSet} style={styles.setButton}>
                        <Text style={styles.buttonLabel}>+</Text>
                    </TouchableOpacity>
                    {
                        exercise.sets.map((set, index) => (
                            <TextInput
                                key={index}
                                style={styles.input}
                                onChangeText={(text) => handleSetChange(index, 'weight', text)}
                                value={set.weight}
                                onBlur={() => handleBlur('weight', set.weight)}
                                placeholder={`Weight ${index + 1}`}
                                placeholderTextColor={raisinBlack}
                                keyboardType="numeric"
                            />
                        ))
                    }
                </View>
                <View style={styles.bodyRow}>
                    <TouchableOpacity onPress={handleRemoveSet} style={styles.setButton}>
                        <Text style={styles.buttonLabel}>-</Text>
                    </TouchableOpacity>
                    {
                        exercise.sets.map((set, index) => (
                            <TextInput
                                key={index}
                                style={styles.input}
                                onChangeText={(text) => handleSetChange(index, 'reps', text)}
                                value={set.reps}
                                onBlur={() => handleBlur('reps', set.reps)}
                                placeholder={`Reps ${index + 1}`}
                                placeholderTextColor={raisinBlack}
                                keyboardType="numeric"
                            />
                        ))
                    }
                </View>
            </View>
            {localErrors.weight && <Text style={styles.error}>{localErrors.weight}</Text>}
            {localErrors.reps && <Text style={styles.error}>{localErrors.reps}</Text>}
            
        </View>
    )
}

export default ResistanceExercise;