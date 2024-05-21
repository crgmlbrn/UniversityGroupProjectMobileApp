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