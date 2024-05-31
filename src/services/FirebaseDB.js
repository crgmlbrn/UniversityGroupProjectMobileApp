
/**
 * File: FirebaseDB.js
 * Description: This is the FirebaseDB.js File, Purpose is to save, fetch, and log user details using the database. 
 * Author: Maulish
 */

import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';


// function to save user details to DB
export const saveDetailsToDB = async (userId, userDetails) => {
  try {
    await firestore()
      .collection('users')
      .doc(userId)
      .set(userDetails, {merge: true}); // add details to database to user's collection
    console.log(`User details saved successfully ${userDetails}`);
  } catch (error) {
    console.error('Error saving user details:', error);
    throw error;
  }
};


// fetches user details
export const fetchUserDetails = async userId => {
  try {
    const userDoc = await firestore().collection('users').doc(userId).get(); // get user doc from firestore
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


// updates newsletter preference of user
export const updateNewsletterPreference = async (userId, preference) => {
  try {
    await firestore()
      .collection('users')
      .doc(userId)
      .update({newsletter: preference}); // update preference
    console.log('Newsletter preference updated successfully');
  } catch (error) {
    console.error('Error updating newsletter preference:', error);
    throw error;
  }
};

// update user detils
export const updateUserDetails = async (userId, userDetails) => {
  try {
    const currentUser = auth().currentUser; // fetch current user 

    if (userDetails.email && currentUser.email !== userDetails.email) {
      await currentUser.updateEmail(userDetails.email); // update email
    }

    // update height and weight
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

// add goal to user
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

// fetch all the goals of a user
export const fetchGoals = async userId => {
  try {
    const goalsSnapshot = await firestore()
      .collection('users')
      .doc(userId)
      .collection('goals')
      .get();
    const goals = goalsSnapshot.docs.map(doc => ({id: doc.id, ...doc.data()})); // generate array of goal objects
    return goals;
  } catch (error) {
    console.error('Error fetching goals:', error);
    throw error;
  }
};


// update progress field of goal
export const updateGoalProgress = async (userId, goalId, newProgress) => {
  try {
    await firestore()
      .collection('users')
      .doc(userId)
      .collection('goals')
      .doc(goalId)
      .update({
        progress: newProgress,
      }); // updates progress with new value
    console.log('Goal progress updated successfully');
  } catch (error) {
    console.error('Error updating goal progress:', error);
    throw error;
  }
};

// deletes a goal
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

// saves personal trainer details from form to user's doc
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

// fetch list of personal trainers
export const fetchPersonalTrainers = async () => {
  try {
    const trainersSnapshot = await firestore()
      .collection('users')
      .where('role', '==', 'PT') // query to check if user is a personal trainer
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

// handles approving a PT application
export const approvePTApplication = async userId => {
  try {
    // update user role and boolean field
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


// rehject PT application
export const rejectPTApplication = async userId => {
  try {

    // delete PT specific fields from user's doc and the boolean application field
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


// handle saving template to user's doc, in collecton of templates
export const addTemplateToUser = async (userId, newTemplate) => {
  try {
    // gets a template object and adds it to user's databse
    const templateRef = await firestore()
      .collection('users')
      .doc(userId)
      .collection('templates')
      .add({
        title: newTemplate.title,
        description: newTemplate.description,
      });
    

    // add exercises to a colection of exercises inside the template
    const exercisePromises = newTemplate.exerciseList.map(async exercise => {
      await templateRef.collection('exercises').add({
        title: exercise.title,
        type: exercise.type,
        sets: exercise.sets || [], // add sets if exercise type is 'rt' else an empty array
        ...exercise, // add other fields of exercises
      });
    });

    await Promise.all(exercisePromises); // check if all exercises successfully added 

    console.log('Template added successfully');
  } catch (error) {
    console.error('Error adding template:', error);
    throw error;
  }
};


// saves a workout to user'd doc, in collection of workouts
export const addWorkoutToUser = async (userId, newWorkout) => {
  try {
    // add workout details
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
    
      // add exercises in the same way as in templates
    const exercisePromises = newWorkout.exerciseList.map(async exercise => {
      await workoutRef.collection('exercises').add({
        title: exercise.title,
        type: exercise.type,
        sets: exercise.sets || [], 
        ...exercise,
      });
    });

    await Promise.all(exercisePromises);

    console.log('Workout added successfully');
  } catch (error) {
    console.error('Error adding workout:', error);
    throw error;
  }
};


// fetches workouts 
export const fetchWorkouts = async (userId) => {
  try {
    const workoutsSnapshot = await firestore()
      .collection('users')
      .doc(userId)
      .collection('workouts')
      .get();

      // convert into array of workouts
    const workouts = [];
    for (const doc of workoutsSnapshot.docs) {
      const workout = { id: doc.id, ...doc.data() };

      // Fetch exercises for workouts
      const exercisesSnapshot = await firestore()
        .collection('users')
        .doc(userId)
        .collection('workouts')
        .doc(workout.id)
        .collection('exercises')
        .get();

      const exercises = exercisesSnapshot.docs.map(exDoc => ({
        id: exDoc.id,
        ...exDoc.data()
      }));

      workout.exerciseList = exercises; // set exercise list of workout
      workouts.push(workout); // add workout to list of workouts
    }

    return workouts;
  } catch (error) {
    console.error('Error fetching workouts:', error);
    throw error;
  }
};

// function to fetch templates of a user
export const fetchTemplates = async (userId) => {
  try {
    // fetch template details
    const templatesSnapshot = await firestore()
      .collection('users')
      .doc(userId)
      .collection('templates')
      .get();

      // below funcitonality to fetch exercises work in the same way as for fetching workouts
    const templates = [];
    for (const doc of templatesSnapshot.docs) {
      const template = { id: doc.id, ...doc.data() };

      // Fetch exercises for templates
      const exercisesSnapshot = await firestore()
        .collection('users')
        .doc(userId)
        .collection('templates')
        .doc(template.id)
        .collection('exercises')
        .get();

      const exercises = exercisesSnapshot.docs.map(exDoc => ({
        id: exDoc.id,
        ...exDoc.data()
      }));

      template.exerciseList = exercises;
      templates.push(template);
    }

    return templates;
  } catch (error) {
    console.error('Error fetching templates:', error);
    throw error;
  }
};


// deletes a template from a user's doc
export const deleteTemplate = async (userId, templateId) => {
  try {
    const templateRef = firestore()
      .collection('users')
      .doc(userId)
      .collection('templates')
      .doc(templateId);

    // Delete all exercises in the template
    const exercisesSnapshot = await templateRef.collection('exercises').get();
    const exerciseDeletions = exercisesSnapshot.docs.map(exerciseDoc => exerciseDoc.ref.delete());
    await Promise.all(exerciseDeletions);

    // Delete the template document
    await templateRef.delete();

    console.log('Template deleted successfully');
  } catch (error) {
    console.error('Error deleting template:', error);
    throw error;
  }
};