import firestore from '@react-native-firebase/firestore';

const handleSaveDetails = () => {
    firestore().collection('users').doc(userId).set({
      name,
      age,
      height,
      weight,
      newsLetterPreference,
      role
    })
    .then(() => {
      console.log('User details added!');
    })
    .catch(error => setError(error.message));
  };

export default handleSaveDetails;
