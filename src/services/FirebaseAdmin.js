/**
 * File: FirebaseAdmin.js
 * Description: This is the FirebaseAdmin.js File, Purpose is to log a user onto the database. 
 * Author: Maulish
 */

import firestore from '@react-native-firebase/firestore';


// function to fetch list of all users
export const fetchUsers = async () => {
    try {
      const usersSnapshot = await firestore().collection('users').get();
      const users = usersSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })); // create array of users fetched
      console.log(users);
      return users;

    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  };