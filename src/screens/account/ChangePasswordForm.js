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

// Component to handle password change
const ChangePassword = ({navigation}) => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [errors, setErrors] = useState({});

  // Function to validate input fields
  const validate = (field, value) => {
    const newErrors = {...errors};

    // Switch case to handle validation for each field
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
        } else { // Password strength checks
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

  // Handle the blur event for input fields to validate them
  const handleBlur = (field, value) => {
    validate(field, value);
  };
  // Function to handle the change password process
  const handleChangePassword = async () => {
    // Validate all fields before proceeding
    const newErrors = {
      ...validate('currentPassword', currentPassword),
      ...validate('newPassword', newPassword),
      ...validate('confirmNewPassword', confirmNewPassword),
    };
    // If no errors, proceed to reauthenticate and change password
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
        <Text style={styles.title} testID='changePasswordTitle'>Change Password</Text>
        <View style={styles.separator} />
        <TextInput
          placeholder="Current Password"
          placeholderTextColor={raisinBlack}
          value={currentPassword}
          onChangeText={setCurrentPassword}
          onBlur={() => handleBlur('currentPassword', currentPassword)}
          style={[styles.input, errors.currentPassword && styles.inputError]}
          secureTextEntry
          testID='currentPasswordInput'
        />
        {errors.currentPassword && (
          <Text style={styles.error} testID='currentPasswordError'>{errors.currentPassword}</Text>
        )}
        <TextInput
          placeholder="New Password"
          placeholderTextColor={raisinBlack}
          value={newPassword}
          onChangeText={setNewPassword}
          onBlur={() => handleBlur('newPassword', newPassword)}
          style={[styles.input, errors.newPassword && styles.inputError]}
          secureTextEntry
          testID='newPasswordInput'
        />
        {errors.newPassword && (
          <Text style={styles.error} testID='newPasswordError'>{errors.newPassword}</Text>
        )}
        <TextInput
          placeholder="Confirm New Password"
          placeholderTextColor={raisinBlack}
          value={confirmNewPassword}
          onChangeText={setConfirmNewPassword}
          onBlur={() => handleBlur('confirmNewPassword', confirmNewPassword)}
          style={[styles.input, errors.confirmNewPassword && styles.inputError]}
          secureTextEntry
          testID='confirmNewPasswordInput'
        />
        {errors.confirmNewPassword && (
          <Text style={styles.error} testID='confirmNewPasswordError'>{errors.confirmNewPassword}</Text>
        )}
        <TouchableOpacity style={styles.button} onPress={handleChangePassword} testID='submitButton'>
          <Text style={styles.buttonText} testID='submitButtonLabel'>Change Password</Text>
        </TouchableOpacity>
        <CustomAlert
          visible={alertVisible}
          message={alertMessage}
          onClose={() => {setAlertVisible(false); 
            if (alertMessage === 'Password updated successfully'){navigation.navigate('ViewAccount')}}
          }
          testId={'alert'}
        />
      </View>
    </ScrollView>
  );
};

export default ChangePassword;
