// Code made by Maulish
// Purpose: To create an authentication system with Firebase
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';

export const signUpWithEmailAndPassword = async (email, password, role) => {
  try {
    const userCredential = await auth().createUserWithEmailAndPassword(email, password);
    const userId = userCredential.user.uid;

    await firestore().collection('users').doc(userId).set({ role: role }, { merge: true });

    console.log('New user registered successfully');
    return userCredential;
  } catch (error) {
    console.error('Error registering new user:', error);
    throw error;
  }
};

export const signInWithEmailAndPassword = async (email, password) => {
  try {
    const userCredential = await auth().signInWithEmailAndPassword(email, password);
    console.log(`User signed in: ${userCredential.user.email}`);
    return userCredential;
  } catch (error) {
    if (error.code === 'auth/invalid-email') {
      console.log('That email address is invalid!');
    }
    if (error.code === 'auth/email-already-in-use'){
      console.log('That email address is already in use!');
    }
    console.error(error);
  }
};

export const logoutUser = async () => {
  try {
    await auth().signOut();
    console.log('User logged out successfully');
  } catch (error) {
    console.error('Error logging out:', error);
    throw error;
  }
};


