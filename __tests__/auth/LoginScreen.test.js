import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import LoginScreen from '../../src/screens/auth/LoginScreen';

jest.mock('../../src/services/FirebaseAuth', () => ({
    signInWithEmailAndPassword: jest.fn(),
  }));

describe('LoginScreen tests', ()=>{
    it('renders correctly', () => {
        const { getByPlaceholderText, getByTestId, queryByTestId } = render(<LoginScreen navigation={{ navigate: jest.fn() }} />);
        
        expect(getByTestId('loginTitle')).toBeTruthy();
        expect(getByTestId('emailInput')).toBeTruthy();
        expect(getByTestId('passwordInput')).toBeTruthy();
        expect(getByTestId('loginButton')).toBeTruthy();
        expect(getByTestId('loginButtonLabel')).toBeTruthy();
        expect(getByTestId('signUpPrompt')).toBeTruthy();
        expect(getByTestId('signUpButton')).toBeTruthy();
        expect(getByTestId('signUpButtonLabel')).toBeTruthy();

        expect(queryByTestId('alert')).toBeNull();
        expect(queryByTestId('emailError')).toBeNull();
        expect(queryByTestId('passwordError')).toBeNull();


        expect(getByPlaceholderText('Email')).toBeTruthy();
        expect(getByPlaceholderText('Password')).toBeTruthy();

      });
});