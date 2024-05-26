import React from "react";
import { View, Alert, TouchableOpacity, ScrollView} from "react-native";
import ResistanceExercise from './restisanceExercise.js';
import CardioExercise from './cardioExercise.js';
import { styles } from "../styles/TrackingStyles";


const ExerciseList = ({exerciseList, setExerciseList}) => {
  const handleRemoveExercise = (index) => {
      let itemsCopy = [...exerciseList];
      itemsCopy.splice(index, 1);
      setExerciseList(itemsCopy)
    }
  
    const handleDigitOnly = (text) => {
      const digitOnlyRegex = /^[0-9]*\.?[0-9]*$/;
  
      if (!digitOnlyRegex.test(text)) {
      Alert.alert(
          'Invalid Input',
          'Please enter digits only.',
          [{text: 'OK'}]);
      }
  };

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
                    <CardioExercise handleDigitOnly={handleDigitOnly} num={index} exercise={exercise} updateExercise={(updatedExercise) => updateExercise(index, updatedExercise)}/>
                  </TouchableOpacity>}
                else {
                  return <TouchableOpacity key={index} onPress={() => handleRemoveExercise(index)} style={{ marginBottom: 10 }} >
                    <ResistanceExercise handleDigitOnly={handleDigitOnly} num={index} exercise={exercise} updateExercise={(updatedExercise) => updateExercise(index, updatedExercise)}/>
                  </TouchableOpacity>
                }
              })
            }
          </View>
        </ScrollView>
    )
}

export default ExerciseList;