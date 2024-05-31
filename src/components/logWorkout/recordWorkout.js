/**
 * File: recordWorkout.js
 * Description: This is the recordWorkout.js File, purpose is to allow the user to record a workout. 
 * Author: Maulish
 */

import React, {useState, useEffect, useCallback} from 'react';
import { useFocusEffect } from '@react-navigation/native';
import {
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Text,
  Alert,
  Keyboard
} from 'react-native';
import {format} from 'date-fns';
import ExerciseList from './exerciseList';
import {styles} from '../../styles/TrackingStyles';
import auth from '@react-native-firebase/auth';
import {addTemplateToUser, addWorkoutToUser} from '../../services/FirebaseDB';
import CustomAlert from '../../components/CustomAlert';
import { raisinBlack } from '../../assests/colors';
import  GoalStyles  from '../../styles/GoalStyles'

const RecordWorkout = ({route, navigation}) => {
  const template = route.params?.template || {};
  console.log("TEMPLATE RECEIVED TO LOG WORKOUT: ", template);
  
  const [title, setTitle] = useState(template.title || '');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState(template.description || '');
  const [exerciseList, setExerciseList] = useState(template.exerciseList || []);
  const [textHeight, setTextHeight] = useState(40);
  const [errors, setErrors] = useState({});
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');

  // Sets the states of the following parameter if a template is being imported to record a workout
  useFocusEffect(
    useCallback(()=> {
      setTitle(template['title'] || '');
      setLocation('');
      setDescription(template['description'] || '');
      setExerciseList(template.exerciseList || []);
      setTextHeight(40);
      setErrors({});
      setAlertVisible(false);
      setAlertMessage('');
    }, [template.title])
  )

  const [isKeyboardVisible, setKeyboardVisible] = useState(false);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setKeyboardVisible(true);
      }
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setKeyboardVisible(false);
      }
    );

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);


  const handleAddCardio = () => {
    let newExercise = {
      title: '',
      type: 'cardio',
      distance: '',
      time: '',
      calories: '',
      heartrate: '',
    };
    setExerciseList([...exerciseList, newExercise]);
  };
  const handleAddResistance = () => {
    let newExercise = {title: '', type: 'rt', sets: [{reps: '', weight: ''}]};
    setExerciseList([...exerciseList, newExercise]);
  };


  // validated title
  const validate = (field, value) => {
    const newErrors = {...errors};

    switch (field) {
      case 'title':
        if (!value.trim()) {
          newErrors.title = 'Title is required';
        } else {
          delete newErrors.title;
        }
        break;
      default:
        break;
    }
    setErrors(newErrors);
    return newErrors;
  };

  //validates exercises
  const validateExercise = exercise => {
    const newErrors = {...errors};
    if (!exercise.title.trim()) {
      newErrors.exerciseTitle = 'Title is required in all exercises';
    } else {
      delete newErrors.exerciseTitle;
    }
    if (exercise.type === 'cardio') {
      if (!exercise.distance.trim()) {
        newErrors.distance = 'Distance is required in all cardio exercises';
      } else if (isNaN(exercise.distance) || exercise.distance <= 0) {
        newErrors.distance =
          'Distance must be a number greater than 0 in all cardio exercises';
      } else {
        delete newErrors.distance;
      }
      if (!exercise.time.trim()) {
        newErrors.time = 'Time is required in all cardio exercises';
      } else if (isNaN(exercise.time) || exercise.time <= 0) {
        newErrors.time =
          'Time must be a number greater than 0 in all cardio exercises';
      } else {
        delete newErrors.time;
      }
      if (
        exercise.heartrate &&
        (isNaN(exercise.heartrate) || exercise.heartrate <= 0)
      ) {
        newErrors.heartrate =
          'Heart rate must be a number greater than 0 in all cardio exercises';
      } else {
        delete newErrors.heartrate;
      }
      if (
        exercise.calories &&
        (isNaN(exercise.calories) || exercise.calories <= 0)
      ) {
        newErrors.calories =
          'Calories burnt must be a number greater than 0 in all cardio exercises';
      } else {
        delete newErrors.calories;
      }
    } else if (exercise.type === 'rt') {
      exercise.sets.forEach((set, index) => {
        if (!set.reps.trim()) {
          newErrors.reps =
            'Repetitions are required in all sets in all resistance exercises';
        } else if (isNaN(set.reps) || set.reps <= 0) {
          newErrors.reps =
            'Repetitions must be a number greater than 0 in all sets in all resistance exercises';
        } else {
          delete newErrors.weight;
        }
        if (!set.weight.trim()) {
          newErrors.weight =
            'Weight is required in all sets in all resistance exercises';
        } else if (isNaN(set.weight) || set.weight <= 0) {
          newErrors.weight =
            'Weight must be a number greater than 0 in all sets in all resistance exercises';
        } else {
          delete newErrors.weight;
        }
      });
    }
    setErrors(newErrors);
    return newErrors;
  };

  const handleBlur = (field, value) => {
    validate(field, value);
  };

  // function to save a workout to database
  const handleSaveWorkout = async () => {
    let newErrors = validate('title', title);

    exerciseList.forEach((exercise, index) => {
      newErrors = {...newErrors, ...validateExercise(exercise, index)};
    });

    setErrors(newErrors);

    if (
      Object.keys(newErrors).length === 0 &&
      Object.keys(exerciseList).length > 0
    ) {
      // create workout object
      const newWorkout = {
        title,
        location,
        date: format(new Date(), 'dd/MM/yyyy'),
        description,
        exerciseList,
      };

      try {
        const currentUser = auth().currentUser; // fetch current user
        if (currentUser) {
          // add workout to user's doc in database
          await addWorkoutToUser(currentUser.uid, newWorkout);
          setAlertMessage('Workout added successfully');
          setAlertVisible(true); // alert the user
        } else {
          setAlertMessage('No user is currently logged in');
          setAlertVisible(true);
        }
      } catch (error) {
        console.log('Error adding workout:', error);
        setAlertMessage('Failed to add workout');
        setAlertVisible(true);
      }
    } else {
      console.log('Validation errors:', newErrors);
    }
  };


  // fucntion to save templates to databse
  const handleSaveTemplate = async () => {
    let newErrors = validate('title', title);

    exerciseList.forEach((exercise, index) => {
      newErrors = {...newErrors, ...validateExercise(exercise, index)};
    });

    setErrors(newErrors);

    if (
      Object.keys(newErrors).length === 0 &&
      Object.keys(exerciseList).length > 0
    ) {
      // create new template object
      const newTemplate = {
        title,
        description,
        exerciseList,
      };

      try {
        const currentUser = auth().currentUser;
        if (currentUser) {
          // function to add template to user's doc in database
          await addTemplateToUser(currentUser.uid, newTemplate);
          setAlertMessage("Template added successfully");
          setAlertVisible(true); // alert the user
        } else {
          setAlertMessage('No user is currently logged in');
          setAlertVisible(true);
        }
      } catch (error) {
        console.log('Error adding template:', error);
        setAlertMessage('Failed to add template');
        setAlertVisible(true);
      }
    } else {
      console.log('Validation errors:', newErrors);
    }
  };



  return (
    <View style={styles.container}>
      <View style={styles.Wrapper}>
        <View style={styles.sectionTitle}>
          <TextInput
            style={styles.workoutTitle}
            onChangeText={setTitle}
            value={title}
            placeholder={'Enter Workout Title'}
            placeholderTextColor={raisinBlack}
            onBlur={() => handleBlur('title', title)}
          />
          <TextInput
            style={styles.workoutLocation}
            onChangeText={setLocation}
            placeholder={'Enter Location'}
            placeholderTextColor={raisinBlack}
            value={location}
          />
        </View>
        {errors.title && <Text style={styles.error}>{errors.title}</Text>}
        <TextInput
          style={[
            styles.workoutDescription,
            {height: Math.min(Math.max(40, textHeight), 160)},
          ]}
          placeholder={'Enter Workout Description'}
          placeholderTextColor={raisinBlack}
          onChangeText={setDescription}
          value={description}
          multiline
          onContentSizeChange={event => {
            setTextHeight(event.nativeEvent.contentSize.height);
          }}
        />
        {errors.exerciseTitle && (
          <Text style={styles.error}>{errors.exerciseTitle}</Text>
        )}
        {errors.weight && <Text style={styles.error}>{errors.weight}</Text>}
        {errors.reps && <Text style={styles.error}>{errors.reps}</Text>}
        {errors.distance && <Text style={styles.error}>{errors.distance}</Text>}
        {errors.time && <Text style={styles.error}>{errors.time}</Text>}
        {errors.heartrate && (
          <Text style={styles.error}>{errors.heartrate}</Text>
        )}
        {errors.cardio && <Text style={styles.error}>{errors.cardio}</Text>}
        <ExerciseList
          exerciseList={exerciseList}
          setExerciseList={setExerciseList}
          errors={errors}
          setErrors={setErrors}
          handleBlur={handleBlur}
        />
        {Object.keys(exerciseList).length === 0 && (
          <Text style={styles.message}>
            {'You must have at least one exercise'}
          </Text>
        )}
      </View>
      <View style={styles.bottomView}>
        {!isKeyboardVisible && (
          <View>
            <View style={styles.addExerciseWrapper}>
          <TouchableOpacity
            onPress={() => {
              handleAddCardio();
            }}>
            <View style={styles.addButton}>
              <Text style={styles.type}>Cardio</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              handleAddResistance();
            }}>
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
        )}
      </View>

      <CustomAlert
          visible={alertVisible}
          message={alertMessage}
          onClose={() => {
            setAlertVisible(false);
          }}
        />
    </View>

  );
};

export default RecordWorkout;
