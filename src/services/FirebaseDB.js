
/**
 * File: FirebaseDB.js
 * Description: This is the FirebaseDB.js File, Purpose is to save, fetch, and log user details using the database. 
 * Author: Maulish
 */

import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';

export const saveDetailsToDB = async (userId, userDetails) => {
  try {
    await firestore()
      .collection('users')
      .doc(userId)
      .set(userDetails, {merge: true});
    console.log(`User details saved successfully ${userDetails}`);
  } catch (error) {
    console.error('Error saving user details:', error);
    throw error;
  }
};

export const fetchUserDetails = async userId => {
  try {
    const userDoc = await firestore().collection('users').doc(userId).get();
    if (userDoc.exists) {
      return userDoc.data();
    } else {
      throw new Error('User not found');
    }
  } catch (error) {
    console.error('Error fetching user details:', error);
    throw error;
  }
};

export const updateNewsletterPreference = async (userId, preference) => {
  try {
    await firestore()
      .collection('users')
      .doc(userId)
      .update({newsletter: preference});
    console.log('Newsletter preference updated successfully');
  } catch (error) {
    console.error('Error updating newsletter preference:', error);
    throw error;
  }
};

export const updateUserDetails = async (userId, userDetails) => {
  try {
    const currentUser = auth().currentUser;

    if (userDetails.email && currentUser.email !== userDetails.email) {
      await currentUser.updateEmail(userDetails.email);
    }

    await firestore().collection('users').doc(userId).update({
      height: userDetails.height,
      weight: userDetails.weight,
    });

    console.log('User details updated successfully');
  } catch (error) {
    console.error('Error updating user details:', error);
    throw error;
  }
};

export const addGoal = async (userId, goal) => {
  try {
    await firestore()
      .collection('users')
      .doc(userId)
      .collection('goals')
      .add(goal);
    console.log('Goal added successfully');
  } catch (error) {
    console.error('Error adding goal:', error);
    throw error;
  }
};

export const fetchGoals = async userId => {
  try {
    const goalsSnapshot = await firestore()
      .collection('users')
      .doc(userId)
      .collection('goals')
      .get();
    const goals = goalsSnapshot.docs.map(doc => ({id: doc.id, ...doc.data()}));
    return goals;
  } catch (error) {
    console.error('Error fetching goals:', error);
    throw error;
  }
};

export const updateGoalProgress = async (userId, goalId, newProgress) => {
  try {
    await firestore()
      .collection('users')
      .doc(userId)
      .collection('goals')
      .doc(goalId)
      .update({
        progress: newProgress,
      });
    console.log('Goal progress updated successfully');
  } catch (error) {
    console.error('Error updating goal progress:', error);
    throw error;
  }
};

export const deleteGoal = async (userId, goalId) => {
  try {
    await firestore()
      .collection('users')
      .doc(userId)
      .collection('goals')
      .doc(goalId)
      .delete();
    console.log('Goal deleted successfully');
  } catch (error) {
    console.error('Error deleting goal:', error);
    throw error;
  }
};

export const savePersonalTrainerDetails = async (userId, trainerDetails) => {
  try {
    await firestore()
      .collection('users')
      .doc(userId)
      .set(trainerDetails, {merge: true});
    console.log('Personal trainer details saved successfully');
  } catch (error) {
    console.error('Error saving personal trainer details:', error);
    throw error;
  }
};

export const fetchPersonalTrainers = async () => {
  try {
    const trainersSnapshot = await firestore()
      .collection('users')
      .where('role', '==', 'PT')
      .get();
    const trainers = trainersSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));
    return trainers;
  } catch (error) {
    console.error('Error fetching personal trainers:', error);
    throw error;
  }
};

export const approvePTApplication = async userId => {
  try {
    await firestore().collection('users').doc(userId).update({
      role: 'PT',
      appliedForPT: false,
    });
    console.log('PT application approved successfully');
  } catch (error) {
    console.error('Error approving PT application:', error);
    throw error;
  }
};

export const rejectPTApplication = async userId => {
  try {
    await firestore().collection('users').doc(userId).update({
      appliedForPT: false,
      description: firestore.FieldValue.delete(),
      speciality: firestore.FieldValue.delete(),
      location: firestore.FieldValue.delete(),
    });
    console.log('PT application rejected and fields deleted successfully');
  } catch (error) {
    console.error('Error rejecting PT application:', error);
    throw error;
  }
};

export const addTemplateToUser = async (userId, newTemplate) => {
  try {
    const templateRef = await firestore()
      .collection('users')
      .doc(userId)
      .collection('templates')
      .add({
        title: newTemplate.title,
        description: newTemplate.description,
      });

    const exercisePromises = newTemplate.exerciseList.map(async exercise => {
      const exerciseRef = await templateRef.collection('exercises').add({
        title: exercise.title,
        type: exercise.type,

        ...exercise,
      });

      if (exercise.type === 'rt') {
        const setPromises = exercise.sets.map(async set => {
          await exerciseRef.collection('sets').add(set);
        });
        await Promise.all(setPromises);
      }
    });

    await Promise.all(exercisePromises);

    console.log('Template added successfully');
  } catch (error) {
    console.error('Error adding template:', error);
    throw error;
  }
};

export const addWorkoutToUser = async (userId, newWorkout) => {
  try {
    const workoutRef = await firestore()
      .collection('users')
      .doc(userId)
      .collection('workouts')
      .add({
        title: newWorkout.title,
        location: newWorkout.location,
        date: newWorkout.date,
        description: newWorkout.description,
      });

    const exercisePromises = newWorkout.exerciseList.map(async exercise => {
      const exerciseRef = await workoutRef.collection('exercises').add({
        title: exercise.title,
        type: exercise.type,

        ...exercise,
      });

      if (exercise.type === 'rt') {
        const setPromises = exercise.sets.map(async set => {
          await exerciseRef.collection('sets').add(set);
        });
        await Promise.all(setPromises);
      }
    });

    await Promise.all(exercisePromises);

    console.log('Workout added successfully');
  } catch (error) {
    console.error('Error adding workout:', error);
    throw error;
  }
};

export const fetchWorkouts = async (userId) => {
  try {
    const workoutsSnapshot = await firestore()
      .collection('users')
      .doc(userId)
      .collection('workouts')
      .get();

    const workouts = [];
    for (const doc of workoutsSnapshot.docs) {
      const workout = {id: doc.id, ...doc.data()};

      const exercisesSnapshot = await firestore()
        .collection('users')
        .doc(userId)
        .collection('workouts')
        .doc(workout.id)
        .collection('exercises')
        .get();

      const exercises = [];
      for (const exerciseDoc of exercisesSnapshot.docs) {
        const exercise = {id: exerciseDoc.id, ...exerciseDoc.data()};

        if (exercise.type === 'rt') {
          const setsSnapshot = await firestore()
            .collection('users')
            .doc(userId)
            .collection('workouts')
            .doc(workout.id)
            .collection('exercises')
            .doc(exercise.id)
            .collection('sets')
            .get();

          const sets = setsSnapshot.docs.map(setDoc => ({
            id: setDoc.id,
            ...setDoc.data(),
          }));
          exercise.sets = sets;
        }
        exercises.push(exercise);
      }
      workout.exerciseList = exercises;
      workouts.push(workout);
    }

    return workouts;
  } catch (error) {
    console.error('Error fetching workouts:', error);
    throw error;
  }
};


export const fetchTemplates = async (userId) => {
  try {
    const templatesSnapshot = await firestore()
      .collection('users')
      .doc(userId)
      .collection('templates')
      .get();

    const templates = [];
    for (const doc of templatesSnapshot.docs) {
      const template = { id: doc.id, ...doc.data() };


      const exercisesSnapshot = await firestore()
        .collection('users')
        .doc(userId)
        .collection('templates')
        .doc(template.id)
        .collection('exercises')
        .get();

      const exercises = [];
      for (const exerciseDoc of exercisesSnapshot.docs) {
        const exercise = { id: exerciseDoc.id, ...exerciseDoc.data() };


        if (exercise.type === 'rt') {
          const setsSnapshot = await firestore()
            .collection('users')
            .doc(userId)
            .collection('templates')
            .doc(template.id)
            .collection('exercises')
            .doc(exercise.id)
            .collection('sets')
            .get();

          const sets = setsSnapshot.docs.map(setDoc => ({ id: setDoc.id, ...setDoc.data() }));
          exercise.sets = sets;
        }

        exercises.push(exercise);
      }

      template.exerciseList = exercises;
      templates.push(template);
    }

    return templates;
  } catch (error) {
    console.error('Error fetching templates:', error);
    throw error;
  }
};

export const deleteTemplate = async (userId, templateId) => {
  try {

    const templateRef = firestore()
      .collection('users')
      .doc(userId)
      .collection('templates')
      .doc(templateId);


    const exercisesSnapshot = await templateRef.collection('exercises').get();
    const exerciseDeletions = exercisesSnapshot.docs.map(async (exerciseDoc) => {
      const exerciseRef = templateRef.collection('exercises').doc(exerciseDoc.id);

      
      if (exerciseDoc.data().type === 'rt') {
        const setsSnapshot = await exerciseRef.collection('sets').get();
        const setDeletions = setsSnapshot.docs.map(setDoc => setDoc.ref.delete());
        await Promise.all(setDeletions);
      }


      return exerciseRef.delete();
    });

    await Promise.all(exerciseDeletions);
    await templateRef.delete();

    console.log('FROM FIREBASEDB Template deleted successfully');
  } catch (error) {
    console.error('Error deleting template:', error);
    throw error;
  }
};
