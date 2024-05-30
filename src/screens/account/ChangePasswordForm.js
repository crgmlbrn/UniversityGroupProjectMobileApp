/**
 * File: ChangePasswordForm.js
 * Description: This is the ChangePasswordForm.js File, purpose is to 
 * create a component to be used in the Change Password function in the app.
 * Author: Didrik & Maulish
 */


import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import auth from '@react-native-firebase/auth';
import CustomAlert from '../../components/CustomAlert';
import styles from '../../styles/ChangePasswordStyles';
import {reauthenticateUser, updatePassword} from '../../services/FirebaseAuth';
import { raisinBlack } from '../../assests/colors';


const ChangePassword = ({navigation}) => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [errors, setErrors] = useState({});

  const validate = (field, value) => {
    const newErrors = {...errors};

    switch (field) {
      case 'currentPassword':
        if (!value.trim()) {
          newErrors.currentPassword = 'Current password cannot be empty';
        } else {
          delete newErrors.currentPassword;
        }
        break;
      case 'newPassword':
        if (!value.trim()) {
          newErrors.newPassword = 'New password cannot be empty';
        } else {
          if (value.length < 6) {
            newErrors.newPassword =
              'New password must be at least 6 characters long';
          } else if (!/[A-Z]/.test(value)) {
            newErrors.newPassword =
              'New password must contain at least one uppercase letter';
          } else if (!/[a-z]/.test(value)) {
            newErrors.newPassword =
              'New password must contain at least one lowercase letter';
          } else if (!/[0-9]/.test(value)) {
            newErrors.newPassword =
              'New password must contain at least one number';
          } else if (!/[!@#$%^&*(),.?":{}|<>]/.test(value)) {
            newErrors.newPassword =
              'New password must contain at least one special character';
          } else {
            delete newErrors.newPassword;
          }
        }
        break;
      case 'confirmNewPassword':
        if (!value.trim()) {
          newErrors.confirmNewPassword = 'Confirm new password cannot be empty';
        } else if (value !== newPassword) {
          newErrors.confirmNewPassword = 'Passwords do not match';
        } else {
          delete newErrors.confirmNewPassword;
        }
        break;
      default:
        break;
    }

    setErrors(newErrors);
    return newErrors;
  };

  const handleBlur = (field, value) => {
    validate(field, value);
  };

  const handleChangePassword = async () => {
    const newErrors = {
      ...validate('currentPassword', currentPassword),
      ...validate('newPassword', newPassword),
      ...validate('confirmNewPassword', confirmNewPassword),
    };

    if (Object.keys(newErrors).length === 0) {
      const isReauthenticated = await reauthenticateUser(currentPassword);
      if (!isReauthenticated){
        setAlertMessage("Failed to check current password. Try again.")
        setAlertVisible(true);
      } else{
        try {
          await updatePassword(newPassword);
          setAlertMessage('Password updated successfully');
          setAlertVisible(true);
        } catch (error) {
          console.error('Error updating password:', error);
          setAlertMessage('Failed to update password');
          setAlertVisible(true);
        }
      };
      // console.log(
      //   'RECEIVED DATA: ',
      //   currentPassword,
      //   newPassword,
      //   confirmNewPassword,
      // );
    } else {
      setErrors(newErrors);
      console.log('Validation errors:', newErrors);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.innerContainer}>
        <Text style={styles.title}>Change Password</Text>
        <View style={styles.separator} />
        <TextInput
          placeholder="Current Password"
          placeholderTextColor={raisinBlack}
          value={currentPassword}
          onChangeText={setCurrentPassword}
          onBlur={() => handleBlur('currentPassword', currentPassword)}
          style={[styles.input, errors.currentPassword && styles.inputError]}
          secureTextEntry
        />
        {errors.currentPassword && (
          <Text style={styles.error}>{errors.currentPassword}</Text>
        )}
        <TextInput
          placeholder="New Password"
          placeholderTextColor={raisinBlack}
          value={newPassword}
          onChangeText={setNewPassword}
          onBlur={() => handleBlur('newPassword', newPassword)}
          style={[styles.input, errors.newPassword && styles.inputError]}
          secureTextEntry
        />
        {errors.newPassword && (
          <Text style={styles.error}>{errors.newPassword}</Text>
        )}
        <TextInput
          placeholder="Confirm New Password"
          placeholderTextColor={raisinBlack}
          value={confirmNewPassword}
          onChangeText={setConfirmNewPassword}
          onBlur={() => handleBlur('confirmNewPassword', confirmNewPassword)}
          style={[styles.input, errors.confirmNewPassword && styles.inputError]}
          secureTextEntry
        />
        {errors.confirmNewPassword && (
          <Text style={styles.error}>{errors.confirmNewPassword}</Text>
        )}
        <TouchableOpacity style={styles.button} onPress={handleChangePassword}>
          <Text style={styles.buttonText}>Change Password</Text>
        </TouchableOpacity>
        <CustomAlert
          visible={alertVisible}
          message={alertMessage}
          onClose={() => {setAlertVisible(false); 
            if (alertMessage === 'Password updated successfully'){navigation.navigate('ViewAccount')}}
          }
        />
      </View>
    </ScrollView>
  );
};

export default ChangePassword;
