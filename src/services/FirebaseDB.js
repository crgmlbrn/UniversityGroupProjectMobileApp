// Code made by Maulish
// Purpose: To save, Fetch and Log user details
import firestore from '@react-native-firebase/firestore';

export const saveDetailsToDB = async (userId, userDetails) => {
  try {
    await firestore().collection('users').doc(userId).set(userDetails, { merge: true });
    console.log(`User details saved successfully ${userDetails}`);
  } catch (error) {
    console.error('Error saving user details:', error);
    throw error;
  }
};

export const fetchUserDetails = async (userId) => {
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
    await firestore().collection('users').doc(userId).update({ newsletter: preference });
    console.log('Newsletter preference updated successfully');
  } catch (error) {
    console.error('Error updating newsletter preference:', error);
    throw error;
  }
};