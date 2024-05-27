import React from "react";
import { View, Alert, TouchableOpacity} from "react-native";
import ResistanceExercise from './restisanceExercise.js';
import CardioExercise from './cardioExercise.js';
import { styles } from "../../styles/TrackingStyles.js";


const ExerciseList = (props) => {
  const handleRemoveExercise = (index) => {
      let itemsCopy = [...props.exerciseItems];
      itemsCopy.splice(index, 1);
      props.setExerciseItems(itemsCopy)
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

    return (
        <View style={styles.items}>
            {
              props.exerciseItems.map((type, index) => {
                if (type == 'cardio'){
                  return <TouchableOpacity key={index} onPress={() => handleRemoveExercise(index)} style={{ marginBottom: 10 }}>
                    <CardioExercise handleDigitOnly={handleDigitOnly} num={index} />
                  </TouchableOpacity>}
                else {
                  return <TouchableOpacity key={index} onPress={() => handleRemoveExercise(index)} style={{ marginBottom: 10 }}>
                    <ResistanceExercise handleDigitOnly={handleDigitOnly} num={index} />
                  </TouchableOpacity>
                }
              })
            }
          </View>
    )
}

export default ExerciseList;