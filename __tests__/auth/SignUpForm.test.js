//Created by Hal
//Test file to test functionality of SignUpForm.js
import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import LoginScreen from '../../src/screens/auth/LoginScreen';
import { signInWithEmailAndPassword } from '../../src/services/FirebaseAuth';

jest.mock('../../src/services/FirebaseAuth', () => ({
    signUpWithEmailAndPassword : jest.fn(),
}));

describe('LoginScreen tests', ()=>{
    
})