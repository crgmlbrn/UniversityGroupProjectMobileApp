import React, { useState } from "react";
import { View, Text, TextInput, Alert, TouchableOpacity } from "react-native";
import { styles } from '../styles/TrackingStyles.js';



const ResistanceExercise = ({handleDigitOnly, exercise, num, updateExercise}) => {
    const handleChange = (field, value) => {
        //As in CardioExercise, used to change a field of an exercise (in this case only title)
        const updatedExercise = { ...exercise, [field]: value };
        updateExercise(updatedExercise);
    };

    const handleNotEmpty = (text) => {
      if (text.length === 0) {
        Alert.alert(
          'Validation Error',
          'This field cannot be blank.',
          [{ text: 'OK'}]);
      }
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
        if (exercise.sets.length > 0) {
            const updatedSets = exercise.sets.slice(0, -1);
            const updatedExercise = { ...exercise, sets: updatedSets };
            updateExercise(updatedExercise);
        }
    };

    return (
        <View>
            <View style={styles.name}>
                <Text style={styles.number}>{num+1}</Text>
                <TextInput style={styles.itemName} onChangeText={(text) => handleChange('title', text)} value={exercise.title} placeholder={'Resistance Exercise Name'} />
                <Text style={styles.minus}>-</Text>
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
                                placeholder={`Weight ${index + 1}`}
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
                                placeholder={`Reps ${index + 1}`}
                                keyboardType="numeric"
                            />
                        ))
                    }
                </View>
            </View>
            
        </View>
    )
}

export default ResistanceExercise;