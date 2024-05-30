//Created by Hal
//Test file to test functionality of SignUpForm.j
//Maybe some tests for onBlur, and cases where there is only one validation, doesn't create CustomAlert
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
    
    const validationCases = [
        { field: 'email', value: '', expectedError: 'Email is required' },
        { field: 'email', value: 'invalid-email', expectedError: 'Invalid email address' },
        { field: 'email', value: 'valid-email@invalid-address', expectedError: 'Invalid email address' },
        { field: 'email', value: 'valid-email@invalidAddress.f', expectedError: 'Invalid email address' },
        { field: 'email', value: 'valid-email@invalid*address.com', expectedError: 'Invalid email address' },
        { field: 'email', value: 'invalid*&email@validAddress.com', expectedError: 'Invalid email address' },
        { field: 'email', value: 'validEmail@validAddress.com', expectedError: null },
    
        { field: 'password', value: '', expectedError: 'Password is required' },
        { field: 'password', value: 'inval', expectedError: 'Password must be at least 6 characters' },
        { field: 'password', value: 'invali', expectedError: 'Password must contain at least one uppercase letter' },
        { field: 'password', value: 'INVALID-PASSWORD1', expectedError: 'Password must contain at least one lowercase letter' },
        { field: 'password', value: 'Invalid-password', expectedError: 'Password must contain at least one number' },
        { field: 'password', value: 'invalidPassword1', expectedError: 'Password must contain at least one special character' },
        { field: 'password', value: 'invalid-password1', expectedError: 'Password must contain at least one uppercase letter' },
        { field: 'password', value: 'Valid!Password1', expectedError: null },
      ];
    
      test.each(validationCases)(
        'validates $field field with value "$value"',
        async ({ field, value, expectedError }) => {
          const { getByTestId, queryByTestId } = render(
            <SignUpForm navigation={{ navigate: jest.fn() }} route={{ params: { isAdminSignup: false } }} />
          );
          const input = getByTestId(`${field}Input`);
          const signUpButton = getByTestId('signUpButton');
    
          fireEvent.changeText(input, value);
          fireEvent.press(signUpButton);
    
          if (expectedError) {
            await waitFor(() => {
              const errorText = getByTestId(`${field}Error`);
              expect(errorText).toBeTruthy();
              expect(errorText.props.children).toBe(expectedError);
            });
          } else {
            await waitFor(() => {
              expect(queryByTestId(`${field}Error`)).toBeNull();
            });
          }
        }
      );

      it('renders an alert object on submitting valid credentials (non admin)', async () => {
        signUpWithEmailAndPassword.mockResolvedValue({
            user: { email: 'validEmail@validAddress.com' }
        });
        const navigateMock = jest.fn();
        const { getByTestId } = render(<SignUpForm navigation={{ navigate: navigateMock }} route={{ params: { isAdminSignup: false } }} />);
        
        const passwordInput = getByTestId('passwordInput');
        const emailInput = getByTestId('emailInput'); 
        const signUpButton = getByTestId('signUpButton');

        fireEvent.changeText(passwordInput, 'Valid!Password1');
        fireEvent.changeText(emailInput, 'validEmail@validAddress.com');
        fireEvent.press(signUpButton);

        await waitFor(() => {
            const alert = getByTestId('alert');
            const alertLabel = getByTestId('alertLabel');
            const alertButton = getByTestId('alertButton');
            const alertButtonLabel = getByTestId('alertButtonLabel');

            expect(alert).toBeTruthy();
            expect(alertLabel).toBeTruthy();
            expect(alertLabel.props.children).toBe('User registered successfully');
            expect(alertButton).toBeTruthy();
            expect(alertButtonLabel).toBeTruthy();
            expect(alertButtonLabel.props.children).toBe('OK');

            fireEvent.press(alertButton);

            expect(navigateMock).toHaveBeenCalledWith('UserDetailsForm');
            });
    });

    it('renders an alert object on invalid credentials submitted (non admin)', async () => {
        signUpWithEmailAndPassword.mockResolvedValue(null);

        const navigateMock = jest.fn();
        const { getByTestId } = render(<SignUpForm navigation={{ navigate: navigateMock }} route={{ params: { isAdminSignup: false } }} />);
        
        const passwordInput = getByTestId('passwordInput');
        const emailInput = getByTestId('emailInput'); 
        const signUpButton = getByTestId('signUpButton');

        fireEvent.changeText(passwordInput, 'Valid!Password1');
        fireEvent.changeText(emailInput, 'validEmail@validAddress.com');
        fireEvent.press(signUpButton);

        await waitFor(() => {
            const alert = getByTestId('alert');
            const alertLabel = getByTestId('alertLabel');
            const alertButton = getByTestId('alertButton');
            const alertButtonLabel = getByTestId('alertButtonLabel');

            expect(alert).toBeTruthy();
            expect(alertLabel).toBeTruthy();
            expect(alertLabel.props.children).toBe('Error signing up.');
            expect(alertButton).toBeTruthy();
            expect(alertButtonLabel).toBeTruthy();
            expect(alertButtonLabel.props.children).toBe('OK');

            fireEvent.press(alertButton);

            expect(navigateMock).not.toHaveBeenCalled();
            });
    });
    it('renders an alert object on submitting valid credentials (admin)', async () => {
      signUpWithEmailAndPassword.mockResolvedValue({
          user: { email: 'validEmail@validAddress.com' }
      });
      const navigateMock = jest.fn();
      const { getByTestId } = render(<SignUpForm navigation={{ navigate: navigateMock }} route={{ params: { isAdminSignup: true } }} />);
      
      const passwordInput = getByTestId('passwordInput');
      const emailInput = getByTestId('emailInput'); 
      const signUpButton = getByTestId('signUpButton');

      fireEvent.changeText(passwordInput, 'Valid!Password1');
      fireEvent.changeText(emailInput, 'validEmail@validAddress.com');
      fireEvent.press(signUpButton);

      await waitFor(() => {
          const alert = getByTestId('alert');
          const alertLabel = getByTestId('alertLabel');
          const alertButton = getByTestId('alertButton');
          const alertButtonLabel = getByTestId('alertButtonLabel');

          expect(alert).toBeTruthy();
          expect(alertLabel).toBeTruthy();
          expect(alertLabel.props.children).toBe('User registered successfully');
          expect(alertButton).toBeTruthy();
          expect(alertButtonLabel).toBeTruthy();
          expect(alertButtonLabel.props.children).toBe('OK');

          fireEvent.press(alertButton);

          expect(navigateMock).toHaveBeenCalledWith('AdminControls');
          });
  });

  it('renders an alert object on invalid credentials submitted (admin)', async () => {
      signUpWithEmailAndPassword.mockResolvedValue(null);

      const navigateMock = jest.fn();
      const { getByTestId } = render(<SignUpForm navigation={{ navigate: navigateMock }} route={{ params: { isAdminSignup: true } }} />);
      
      const passwordInput = getByTestId('passwordInput');
      const emailInput = getByTestId('emailInput'); 
      const signUpButton = getByTestId('signUpButton');

      fireEvent.changeText(passwordInput, 'Valid!Password1');
      fireEvent.changeText(emailInput, 'validEmail@validAddress.com');
      fireEvent.press(signUpButton);

      await waitFor(() => {
          const alert = getByTestId('alert');
          const alertLabel = getByTestId('alertLabel');
          const alertButton = getByTestId('alertButton');
          const alertButtonLabel = getByTestId('alertButtonLabel');

          expect(alert).toBeTruthy();
          expect(alertLabel).toBeTruthy();
          expect(alertLabel.props.children).toBe('Error signing up.');
          expect(alertButton).toBeTruthy();
          expect(alertButtonLabel).toBeTruthy();
          expect(alertButtonLabel.props.children).toBe('OK');

          fireEvent.press(alertButton);

          expect(navigateMock).not.toHaveBeenCalled();
          });
  });
});