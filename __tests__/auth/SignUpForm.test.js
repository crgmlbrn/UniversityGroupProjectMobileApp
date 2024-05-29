//Created by Hal
//Test file to test functionality of SignUpForm.js
import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import SignUpForm from '../../src/screens/auth/SignUpForm';
import { signUpWithEmailAndPassword } from '../../src/services/FirebaseAuth';

jest.mock('../../src/services/FirebaseAuth', () => ({
    signUpWithEmailAndPassword: jest.fn(),
}));

describe('SignUpForm tests', ()=>{
    beforeEach(() => {
        jest.clearAllMocks(); 
    });

    it('renders correctly', () => {
        const { getByTestId, getByPlaceholderText, queryByTestId } = render(
          <SignUpForm navigation={{ navigate: jest.fn() }} route={{ params: { isAdminSignup: false } }} />
        );
        
        expect(getByTestId('signUpTitle')).toBeTruthy();
        expect(getByTestId('emailInput')).toBeTruthy();
        expect(getByTestId('passwordInput')).toBeTruthy();
        expect(getByTestId('signUpButton')).toBeTruthy();
        expect(getByTestId('signUpButtonLabel')).toBeTruthy();
    
        expect(queryByTestId('alert')).toBeNull();
        expect(queryByTestId('emailError')).toBeNull();
        expect(queryByTestId('passwordError')).toBeNull();
    
        expect(getByPlaceholderText('Email')).toBeTruthy();
        expect(getByPlaceholderText('Password')).toBeTruthy();
      });
})