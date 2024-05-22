import React, {useState, useEffect} from 'react';
import {View, Text, Button, Switch, ScrollView} from 'react-native';
import styles from '../styles/ViewAccountStyles';
import {
  fetchUserDetails,
  updateNewsletterPreference,
} from '../services/FirebaseDB';
import auth from '@react-native-firebase/auth';
import CustomAlert from '../components/CustomAlert';

const ViewAccount = () => {
  const [userData, setUserData] = useState(null);
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [newsletterValue, setNewsletterValue] = useState(undefined);

  const getUserDetails = async () => {
    try {
      const currentUser = auth().currentUser;
      if (currentUser) {
        const userDetails = await fetchUserDetails(currentUser.uid);
        setUserData(userDetails);
        setNewsletterValue(userData.newsletter);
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

  useEffect(() => {
    getUserDetails();
  }, []);

  const handleNewsLetterChange = async value => {
    try {
      const currentUser = auth().currentUser;
      if (currentUser) {
        await updateNewsletterPreference(currentUser.uid, value);
        await getUserDetails();
      } else {
        console.log('No user is currently logged in');
      }
    } catch (error) {
      console.log('Error updating newsletter preference:', error);
    }
  };

  if (!userData) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>My Account</Text>
      <View style={styles.separator} />
      <Text style={styles.label}>
        Email: <Text style={styles.detail}>{auth().currentUser.email}</Text>
      </Text>
      <Text style={styles.label}>
        Name: <Text style={styles.detail}>{userData.name}</Text>
      </Text>
      <Text style={styles.label}>
        Height: <Text style={styles.detail}>{userData.height}</Text>
      </Text>
      <Text style={styles.label}>
        Weight: <Text style={styles.detail}>{userData.weight}</Text>
      </Text>
      <View style={styles.switchContainer}>
        <Text style={styles.label}>Tick to recieve Newsletter via email</Text>
        <Switch
          value={userData.newsletter}
          onValueChange={handleNewsLetterChange}
        />
      </View>
      <View style={styles.separator} />
      <Button
        title="Change Password"
        // update on press event handler after change password is generated
        onPress={() => {}}
        color="#d97455"
      />
      <TouchableOpacity style={[styles.button, styles.logoutButton]} onPress={handleLogout}>
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>
      <CustomAlert
        visible={alertVisible}
        message={alertMessage}
        onClose={() => setAlertVisible(false)}
      />
    </ScrollView>
  );
};

export default ViewAccount;
