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

    it('renders correctly for non-admins', () => {
        const { getByTestId, getByPlaceholderText, queryByTestId } = render(
          <SignUpForm navigation={{ navigate: jest.fn() }} route={{ params: { isAdminSignup: false } }} />
        );
        
        const signUpTitle = getByTestId('signUpTitle')
        const signUpButtonLabel = getByTestId('signUpButtonLabel')

        expect(signUpTitle).toBeTruthy();
        expect(signUpTitle.props.children).toBe('Sign Up');
        expect(getByTestId('emailInput')).toBeTruthy();
        expect(getByTestId('passwordInput')).toBeTruthy();
        expect(getByTestId('signUpButton')).toBeTruthy();
        expect(signUpButtonLabel).toBeTruthy();
        expect(signUpButtonLabel.props.children).toBe('Continue');
    
        expect(queryByTestId('alert')).toBeNull();
        expect(queryByTestId('emailError')).toBeNull();
        expect(queryByTestId('passwordError')).toBeNull();
    
        expect(getByPlaceholderText('Email')).toBeTruthy();
        expect(getByPlaceholderText('Password')).toBeTruthy();
      });
    
    it('renders correctly for admins', () => {
      const { getByTestId, getByPlaceholderText, queryByTestId } = render(
        <SignUpForm navigation={{ navigate: jest.fn() }} route={{ params: { isAdminSignup: true } }} />
      );
      
      const signUpTitle = getByTestId('signUpTitle')
      const signUpButtonLabel = getByTestId('signUpButtonLabel')

      expect(signUpTitle).toBeTruthy();
      expect(signUpTitle.props.children).toBe('Register New Admin');
      expect(getByTestId('emailInput')).toBeTruthy();
      expect(getByTestId('passwordInput')).toBeTruthy();
      expect(getByTestId('signUpButton')).toBeTruthy();
      expect(signUpButtonLabel).toBeTruthy();
      expect(signUpButtonLabel.props.children).toBe('Add Admin Details');
  
      expect(queryByTestId('alert')).toBeNull();
      expect(queryByTestId('emailError')).toBeNull();
      expect(queryByTestId('passwordError')).toBeNull();
  
      expect(getByPlaceholderText('Email')).toBeTruthy();
      expect(getByPlaceholderText('Password')).toBeTruthy();
    });
    
    it('validates email field without input', async () => {
      const { getByTestId } = render(<SignUpForm navigation={{ navigate: jest.fn() }} route={{ params: { isAdminSignup: false } }} />);
        
      const emailInput = getByTestId('emailInput');
      const signUpButton = getByTestId('signUpButton');

      fireEvent.changeText(emailInput, '');
      fireEvent.press(signUpButton);

      await waitFor(() => {
          const emailError = getByTestId('emailError');
          expect(emailError).toBeTruthy();
          expect(emailError.props.children).toBe('Email is required');
        });
    });
})