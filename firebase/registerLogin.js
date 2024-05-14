import auth from './firebaseconfig';

const handleSignUp = () => {
    auth().createUserWithEmailAndPassword(email, password)
      .then(userCredentials => {
        const user = userCredentials.user;
        console.log('Registered with:', user.email);
      })
      .catch(error => setError(error.message));
  };

const handleLogin = () => {
    auth().signInWithEmailAndPassword(email, password)
      .then(userCredentials => {
        const user = userCredentials.user;
        console.log('Logged in with:', user.email);
      })
      .catch(error => setError(error.message));
  };

export default {handleSignUp, handleLogin};