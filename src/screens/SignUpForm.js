import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {signUpWithEmailAndPassword} from '../services/FirebaseAuth';
import CustomAlert from '../components/CustomAlert';
import styles from '../styles/SignUpFormStyles';
import validate from '../services/SignUpValidate';

const SignUpForm = ({navigation}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');

  // const validate = ({errors, setErrors, field, value}) => {
  //   const newErrors = {...errors};

  //   switch (field) {
  //     case 'email':
  //       if (!value.trim()) {
  //         newErrors.email = 'Email is required';
  //       } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
  //         newErrors.email = 'Invalid email address';
  //       } else {
  //         delete newErrors.email;
  //       }
  //       break;
  //     case 'password':
  //       if (!value.trim()) {
  //         newErrors.password = 'Password is required';
  //       } else if (value.length < 6) {
  //         newErrors.password = 'Password must be at least 6 characters';
  //       } else if (!/[A-Z]/.test(value)) {
  //         newErrors.password =
  //           'Password must contain at least one uppercase letter';
  //       } else if (!/[a-z]/.test(value)) {
  //         newErrors.password =
  //           'Password must contain at least one lowercase letter';
  //       } else if (!/[0-9]/.test(value)) {
  //         newErrors.password = 'Password must contain at least one number';
  //       } else if (!/[!@#$%^&*(),.?":{}|<>]/.test(value)) {
  //         newErrors.password =
  //           'Password must contain at least one special character';
  //       } else {
  //         delete newErrors.password;
  //       }
  //       break;
  //     default:
  //       break;
  //   }

  //   setErrors(newErrors);
  //   return newErrors;
  // };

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
        );
        if (userCredential) {
          console.log('User registered successfully:', userCredential);
          setAlertMessage('User registered successfully');
          setAlertVisible(true);
        }
      } catch (error) {
        console.log('Error during sign up:', error);
        setAlertMessage(error.message);
        setAlertVisible(true);
      }
    } else {
      setErrors(newErrors);
      console.log('Validation errors:', newErrors);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.innerContainer}>
        <Text style={styles.title}>Sign Up</Text>
        <View style={styles.separator} />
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
          <Text style={styles.buttonText}>Continue</Text>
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
