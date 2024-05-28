import React, {useCallback, useState} from "react";
import {Text, View} from 'react-native';
import {useFocusEffect} from '@react-navigation/native'
import {fetchUserDetails,} from '../../services/FirebaseDB';
import auth from '@react-native-firebase/auth';
import styles from '../../styles/ViewAccountStyles';


const BMIScale =() =>  {
    const [userData, setUserData] = useState(null);
  useFocusEffect(

    useCallback(() => {
    const getUserDetails = async () => {
      try {
        const currentUser = auth().currentUser;
        if (currentUser) {
          const userDetails = await fetchUserDetails(currentUser.uid);
          setUserData(userDetails);

        } else {
          setAlertMessage('No user is logged in currently!');
          setAlertVisible(true);
          throw new Error('No user is logged in currently!');
        }
      } catch (error) {
        console.log(2);
        console.error('Error fetching user details:', error);
      }
    };

    getUserDetails();
  }, []));


  if (!userData) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Loading...</Text>
      </View>
    );
  }

    return (
        <Text >
        {(userData.weight)/(userData.height * userData.height)*10000}
      </Text>
    )
}

export default BMIScale;





