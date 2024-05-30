/**
 * File: excerciseList.js
 * Description: This is the excerciseList.js File, purpose is to display and change the exercise list for the user.
 * Author: Craig & Hal
 */

import React from "react";
import { View, Alert, TouchableOpacity, ScrollView} from "react-native";
import ResistanceExercise from './restisanceExercise.js';
import CardioExercise from './cardioExercise.js';
import { styles } from "../../styles/TrackingStyles.js";


const ExerciseList = ({exerciseList, setExerciseList, errors, setErrors, handleBlur}) => {
  const handleRemoveExercise = (index) => {
    console.log('Deleting: ', exerciseList[index]);
      let itemsCopy = [...exerciseList];
      itemsCopy.splice(index, 1);
      console.log('exerciseList: before', exerciseList)
      setExerciseList(itemsCopy)
      console.log('exerciseList: after', exerciseList)
      
    }

  const updateExercise = (index, updatedExercise) => {
    //Receives updated exercise from child component, and updates the value stored within the exerciseList attribute of workout
    const newExerciseList = [...exerciseList];
    newExerciseList[index] = updatedExercise;
    setExerciseList(newExerciseList);
};

    return (
      <ScrollView>
        <View style={styles.items}>
            {
              exerciseList.map((exercise, index) => {
                if (exercise.type == 'cardio'){
                  return <View style = {{marginBottom: 10}}>
                    <CardioExercise 
                      key={index}
                      num={index} 
                      exercise={exercise}
                      handleRemoveExercise = {() => handleRemoveExercise(index)}
                      updateExercise={(updatedExercise) => updateExercise(index, updatedExercise)} 
                      errors={errors} 
                      setErrors={setErrors}
                      />
                  </View>
                }
                else {
                  return <View style = {{marginBottom: 10}}>
                    <ResistanceExercise 
                      key={index} 
                      num={index}
                      exercise={exercise} 
                      updateExercise={(updatedExercise) => updateExercise(index, updatedExercise)} 
                      handleRemoveExercise = {() => handleRemoveExercise(index)}
                      errors={errors} 
                      setErrors={setErrors} 
                      />
                  </View>
                  }
              })
            }
          </View>
          <View style={styles.spacer} />
        </ScrollView>
    )
}

export default ExerciseList;