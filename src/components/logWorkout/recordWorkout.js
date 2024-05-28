import React , {useState} from "react";
import { View , TextInput, TouchableOpacity, ScrollView, Text, Alert} from "react-native";
// import ScalableTextInput from "../ScalableInput";
import ExerciseList from "./exerciseList";
import { styles } from "../../styles/TrackingStyles";


const RecordWorkout = () => {
    const [exerciseItems, setExerciseItems] = useState([]);

  const handleAddCardio = () => {
    let type = 'cardio';
    setExerciseItems([...exerciseItems, type])
  }
  const handleAddResistance = () => {
    let type = 'resistance';
    setExerciseItems([...exerciseItems, type])
  }
  const handleSaveWorkout = () => {
    (
      Alert.alert(
        'Workout Saved',
        'Your workout has been saved successfully.',
        [{ text: 'OK'}]
      )
  )
  };

  const handleSaveTemplate = () => {
    (
      Alert.alert(
        'Template Saved',
        'Your workout template has been saved successfully.',
        [{ text: 'OK'}]
      )
  )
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
    <View style={styles.container}>
        <View style={styles.Wrapper}>
            
            <View style={styles.sectionTitle}>
            <TextInput style={styles.workoutTitle} onChangeText={handleNotEmpty} placeholder={'Enter Workout Title'} />
            <TextInput style={styles.workoutLocation} placeholder={'Enter Location'} />
            </View>
            {/* <ScalableTextInput placeholder={'Enter Workout Description'}/> */}

            <ScrollView>
            <ExerciseList exerciseItems={exerciseItems} setExerciseItems={setExerciseItems}/>
            <View style={styles.spacer} />
            </ScrollView>

        </View>

        <View style={styles.addExerciseWrapper}>
            <TouchableOpacity onPress={() => handleAddCardio()}>
            <View style={styles.addButton}>
                <Text style={styles.type}>Cardio</Text>
            </View>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => handleAddResistance()}>
            <View style={styles.addButton}>
                <Text style={styles.type}>Resistance</Text>
            </View>
            </TouchableOpacity>
        </View>
        <View style={styles.SaveWrapper}>
            <TouchableOpacity onPress={() => handleSaveWorkout()}>
                <View style={styles.SaveButton}>
                <Text style={styles.type}>Save Workout</Text>
                </View>
            </TouchableOpacity>
    
            <TouchableOpacity onPress={() => handleSaveTemplate()}>
                <View style={styles.SaveButton}>
                <Text style={styles.type}>Save as Template</Text>
                </View>
            </TouchableOpacity>
    
            </View>

    </View>
  )
}


export default RecordWorkout;