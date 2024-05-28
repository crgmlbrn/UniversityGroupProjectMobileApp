// Made by Maulish and Ollie
// Purpose: To create a Sign Up Form for the user to be able to enter the details to make their account
import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {signUpWithEmailAndPassword} from '../../services/FirebaseAuth';
import {fetchUserDetails} from '../../services/FirebaseDB';
import CustomAlert from '../../components/CustomAlert';
import styles from '../../styles/SignUpFormStyles';
import validate from '../../services/SignUpValidate';
import auth from '@react-native-firebase/auth';

const SignUpForm = ({navigation}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [role, setRole] = useState('user');
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkUserRole = async () => {
      try {
        const currentUser = auth().currentUser;
        if (currentUser) {
          const userDetails = await fetchUserDetails(currentUser.uid);
          if (userDetails.role === 'admin') {
            setIsAdmin(true);
            setRole('admin');
          }
        } else {
          return;
        }
      } catch (error) {
        console.error('Error checking user role:', error);
        Alert.alert('Error', 'Failed to check user role');
      } finally {
        setLoading(false);
      }
    };

    checkUserRole();
  }, []);

  const handleBlur = (field, value) => {
    validate(errors, setErrors, field, value);
  };

  const handleSubmit = async () => {
    const newErrors = {
      ...validate(errors, setErrors, 'email', email),
      ...validate(errors, setErrors, 'password', password),
    };

    if (Object.keys(newErrors).length === 0) {
      try {
        const userCredential = await signUpWithEmailAndPassword(
          email,
          password,
          role,
        );
        if (userCredential) {
          console.log('User registered successfully:', userCredential);
          setAlertMessage('User registered successfully');
          setAlertVisible(true);
        } else {
          setAlertMessage('Error signing up.');
          setAlertVisible(true);
        }
      } catch (error) {
        console.log('Error during sign up:', error);
      }
    } else {
      setErrors(newErrors);
      console.log('Validation errors:', newErrors);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.innerContainer}>
        <Text style={styles.title}>
          {isAdmin ? 'Register New Admin' : 'Sign Up'}
        </Text>
        <View style={styles.separator}/>
        <TextInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          onBlur={() => handleBlur('email', email)}
          style={[styles.input, errors.email && styles.inputError]}
        />
        {errors.email && <Text style={styles.error}>{errors.email}</Text>}
        <TextInput
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          onBlur={() => handleBlur('password', password)}
          style={[styles.input, errors.password && styles.inputError]}
          secureTextEntry
        />
        {errors.password && <Text style={styles.error}>{errors.password}</Text>}
        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>
            {isAdmin ? 'Add Admin Details' : 'Continue'}
          </Text>
        </TouchableOpacity>

        <CustomAlert
          visible={alertVisible}
          message={alertMessage}
          onClose={() => {
            setAlertVisible(false);
            if (alertMessage === 'User registered successfully') {
              navigation.navigate('UserDetailsForm');
            }
          }}
        />
      </View>
    </ScrollView>
  );
};

export default SignUpForm;
