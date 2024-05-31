
/**
 * File: FirebaseAuth.js
 * Description: This is the FirebaseAuth.js File, Purpose is to authenticate user details using the database. 
 * Author: Maulish
 */

import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';


// handles creating new users and signing them in 
export const signUpWithEmailAndPassword = async (email, password, role) => {
  try {
    const userCredential = await auth().createUserWithEmailAndPassword(email, password);
    const userId = userCredential.user.uid;

     // add the role and email to their document
    await firestore().collection('users').doc(userId).set({ role: role, email: email }, { merge: true });

    console.log('New user registered successfully');
    return userCredential; // return user
  } catch (error) {
    console.error('Error registering new user:', error);
    throw error;
  }
};


// handles signing in an existing user 
export const signInWithEmailAndPassword = async (email, password) => {
  try {
    const userCredential = await auth().signInWithEmailAndPassword(email, password); // sign in user
    console.log(`User signed in: ${userCredential.user.email}`);
    return userCredential; // return user
  } catch (error) {
    // return error according to error codes 
    if (error.code === 'auth/invalid-email') {
      console.log('That email address is invalid!');
    }
    if (error.code === 'auth/email-already-in-use'){
      console.log('That email address is already in use!');
    }
    console.error(error);
  }
};

// logs out user
export const logoutUser = async () => {
  try {
    await auth().signOut();
    console.log('User logged out successfully');
  } catch (error) {
    console.error('Error logging out:', error);
    throw error;
  }
};


// handles updating password of a user
export const updatePassword = async (newPassword) => {
  try {
    const user = auth().currentUser; // fetches current user
    await user.updatePassword(newPassword); // updates password
    console.log('Password updated successfully');
  } catch (error) {
    console.error('Error updating password:', error);
    throw error;
  }
};


// handles reauthenticating user to check their crediblity 
export const reauthenticateUser = async (currentPassword) => {
  const user = auth().currentUser;
  const credential = auth.EmailAuthProvider.credential(user.email, currentPassword); // create credentials

  try {
    await user.reauthenticateWithCredential(credential); // reauthenticate user
    return true;
  } catch (error) {
    console.error('Error re-authenticating user:', error);
    return false;
  }
};


