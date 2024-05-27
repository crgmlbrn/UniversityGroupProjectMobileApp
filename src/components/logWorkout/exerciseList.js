import React from "react";
import { View, Alert, TouchableOpacity, ScrollView} from "react-native";
import ResistanceExercise from './restisanceExercise.js';
import CardioExercise from './cardioExercise.js';
import { styles } from "../../styles/TrackingStyles.js";


const ExerciseList = ({exerciseList, setExerciseList, errors, setErrors, handleBlur}) => {
  const handleRemoveExercise = (index) => {
      let itemsCopy = [...exerciseList];
      itemsCopy.splice(index, 1);
      setExerciseList(itemsCopy)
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
                  return <TouchableOpacity key={index} onPress={() => handleRemoveExercise(index)} style={{ marginBottom: 10 }}>
                    <CardioExercise num={index} exercise={exercise} updateExercise={(updatedExercise) => updateExercise(index, updatedExercise)} errors={errors} setErrors={setErrors} handleBlur={handleBlur}/>
                  </TouchableOpacity>}
                else {
                  return <TouchableOpacity key={index} onPress={() => handleRemoveExercise(index)} style={{ marginBottom: 10 }} >
                    <ResistanceExercise num={index} exercise={exercise} updateExercise={(updatedExercise) => updateExercise(index, updatedExercise)} errors={errors} setErrors={setErrors} handleBlur={handleBlur}/>
                  </TouchableOpacity>
                }
              })
            }
          </View>
        </ScrollView>
    )
}

export default ExerciseList;