import React, { useState } from "react";
import { View, Text, Alert, TextInput } from "react-native";
import { styles } from '../styles/TrackingStyles.js';

const CardioExercise = ({handleDigitOnly, exercise, num, updateExercise}) => {

    const handleChange = (field, value) => {
        //Creates a new exercise with the relevant field updated with the new value, this is then passed to the above updateExercise function to replace the old exercise object in exerciseList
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

    return (
        <View>
            <View style={styles.name}>
                <Text style={styles.number}>{num + 1}</Text>
                <TextInput style={styles.itemName}  onChangeText={(text) => handleChange('title', text)} placeholder={'Cardio Exercise'}  value={exercise.title}/>
                <Text style={styles.minus}>-</Text>
            </View>
            <View style={styles.body}>
                <View style={styles.bodyRow}>
                    <TextInput style={styles.input} onChangeText={(text) => handleChange('distance', text)} placeholder={'Distance'} keyboardType="numeric" value={exercise.distance}/>
                    <TextInput style={styles.input} onChangeText={(text) => handleChange('time', text)} placeholder={'Time'} keyboardType="numeric" value={exercise.time} />
                </View>
                <View style={styles.bodyRow}>
                    <TextInput style={styles.input} onChangeText={(text) => handleChange('heartrate', text)} placeholder={'Heart Rate'} keyboardType="numeric" value={exercise.heartrate} />
                    <TextInput style={styles.input} onChangeText={(text) => handleChange('calories', text)} placeholder={'Calories Burnt'} keyboardType="numeric" value={exercise.calories} />
                </View>
            </View>
            
        </View>
    )
}

export default CardioExercise;