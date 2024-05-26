import React , {useState} from "react";
import { View , TextInput, TouchableOpacity, ScrollView, Text, Alert} from "react-native";
import {format} from 'date-fns';
import ExerciseList from "./exerciseList";
import { styles } from "../styles/TrackingStyles";


const RecordWorkout = () => {
    const [title, setTitle] = useState('');
    const [location, setLocation] = useState('');
    const [description, setDescription] = useState('');
    const [exerciseList, setExerciseList] = useState([]);
    const [textHeight, setTextHeight] = useState(40); 

  const handleAddCardio = () => {
    let type = 'cardio';
    setExerciseList([...exerciseList, type])
  }
  const handleAddResistance = () => {
    let type = 'resistance';
    setExerciseList([...exerciseList, type])
  }
  const handleSaveWorkout = () => {
    const newWorkout = {
      title,
      location,
      date: format(new Date(), 'dd/MM/yyyy'),
      description,
      exerciseList
    };
    console.log(newWorkout);
  };

  const handleSaveTemplate = () => {
    const newTemplate = {
      title,
      description,
      exerciseList,
  };
  console.log(newTemplate);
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
              <TextInput style={styles.workoutTitle} onChangeText={setTitle} placeholder={'Enter Workout Title'} />
              <TextInput style={styles.workoutLocation} onChangeText={setLocation} placeholder={'Enter Location'} />
            </View>
            <TextInput
                style={[styles.textInput, { height: Math.min(Math.max(40, textHeight), 160)  }]}
                placeholder={'Enter Workout Description'}
                onChangeText={setDescription}
                multiline
                onContentSizeChange={(event) => {
                     setTextHeight(event.nativeEvent.contentSize.height);
                 }}
            />
            <ExerciseList exerciseList={exerciseList} setExerciseList={setExerciseList}/>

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