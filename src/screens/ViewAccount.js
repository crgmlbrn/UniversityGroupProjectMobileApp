import React, {useState, useEffect} from 'react';
import {View, Text, Button, Switch, ScrollView, TouchableOpacity} from 'react-native';
import styles from '../styles/ViewAccountStyles';
import {
  fetchUserDetails,
  updateNewsletterPreference,
} from '../services/FirebaseDB';
import auth from '@react-native-firebase/auth';
import { logoutUser } from '../services/FirebaseAuth';
import CustomAlert from '../components/CustomAlert';
import TrainerDetailsForm from '../components/PTDetailsForm';

const ViewAccount = ({navigation}) => {
  const [showPTForm, setPTForm] = useState('');
  const [showEmailForm, setEmailForm] = useState('');
  const [showPassForm, setPassForm] = useState('');
  const [userData, setUserData] = useState(null);
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [role, setRole] = useState('');
  const [appliedForPT, setAppliedForPT] = useState(null);
  



  useEffect(() => {
    const getUserDetails = async () => {
      try {
        const currentUser = auth().currentUser;
        if (currentUser) {
          const userDetails = await fetchUserDetails(currentUser.uid);
          setUserData(userDetails);
          setAppliedForPT(userData.appliedForPT);
          setRole(userData.role);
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


  const handleLogout = async () => {
    try {
      await logoutUser();
      navigation.navigate('Login');
      console.log(auth.currentUser)
    } catch (error) {
      console.error('Error logging out:', error);
      setAlertMessage('Failed to log out');
      setAlertVisible(true);
    }
  };


  const renderPTApplicationStatus = () => {
    if (userData.role === 'PT') {
      return null;
    }

    if (userData.ptApplicationStatus === 'under_review') {
      return <Text>Your application to become a personal trainer is under review.</Text>;
    }

    return (
      <Button style={styles.button} title="Apply to become Personal Trainer" onPress={() => {navigation.navigate("PTDetailsForm")}}/>
        
    );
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
        Height: <Text style={styles.detail}>{userData.height}cm</Text>
      </Text>
      <Text style={styles.label}>
        Weight: <Text style={styles.detail}>{userData.weight}kg</Text>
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
        title="Change Email"
        style={styles.button}
        // update on press event handler after change password is generated
        onPress={() => {navigation.navigate("ChangeEmail")}}
        
      />
      <Button 
        title="Change Password"
        style={styles.button}
        // update on press event handler after change password is generated
        onPress={() => {navigation.navigate("ChangePassword")}}
      />
      {renderPTApplicationStatus()}
      <Button title="Logout" style={styles.button} onPress={handleLogout}/>
      <CustomAlert
        visible={alertVisible}
        message={alertMessage}
        onClose={() => setAlertVisible(false)}
      />
    </ScrollView>
  );
};

export default ViewAccount;
