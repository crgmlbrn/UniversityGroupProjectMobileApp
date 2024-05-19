import React, { useState, useEffect } from 'react';
import {Alert} from 'react-native'
import auth from '@react-native-firebase/auth';

const appAuth = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [user, setUser] = useState(null);

    useEffect(() => {
        const unSub = auth().onAuthStateChanged(userAuth => {
            setUser(userAuth);
        });

        return unSub;
    }, []);


    const handleSignUp = () => {
        auth()
            .createUserWithEmailAndPassword(email, password)
            .then(() => {
                console.log(`New user created and signed-in: ${email}.`);
        })
            .catch(error => {
                if (error.code === 'auth/email-already-in-use') {
                    Alert.alert('Error:', 'This email is already in use, Login.');
                } else if (error.code === 'auth/invalid-email') {
                    Alert.alert('Error:', 'Invalid email address, please use a valid email to register.');
                } else {
                    Alert.alert('Error', error.message);
                }
                console.error(error);
        });
    };

    const handleSignOut = () => {
        auth()
          .signOut()
          .then(() => {
            console.log('User successfully signed-out!');
          })
          .catch(error => {
            console.error('Error signing out:', error);
          });
      };

}

export default appAuth;