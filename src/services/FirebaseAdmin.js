import firestore from '@react-native-firebase/firestore';

export const fetchUsers = async () => {
    try {
      const usersSnapshot = await firestore().collection('users').get();
      const users = usersSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      console.log(users);
      return users;

    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  };