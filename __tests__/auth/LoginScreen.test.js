//Created by Hal
//Test file to test functionality of LoginScreen.js
import React from 'react';
import { render, fireEvent, waitFor, act } from '@testing-library/react-native';
import LoginScreen from '../../src/screens/auth/LoginScreen';
import { signInWithEmailAndPassword } from '../../src/services/FirebaseAuth';

jest.mock('../../src/services/FirebaseAuth', () => ({
    signInWithEmailAndPassword: jest.fn(),
}));

describe('LoginScreen tests', ()=>{
    beforeEach(() => {
        jest.clearAllMocks(); 
    });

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
            const { getByPlaceholderText, getByTestId, queryByTestId } = render(<LoginScreen navigation={{ navigate: jest.fn() }} />);
            const input = getByTestId(`${field}Input`);
            const loginButton = getByTestId('loginButton');

            fireEvent.changeText(input, value);
            fireEvent.press(loginButton);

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

    it('navigates to SignUp screen on pressing the signUpButton', () => {
        const navigateMock = jest.fn();
        const { getByTestId } = render(<LoginScreen navigation={{ navigate: navigateMock }} />);
        
        const signUpButton = getByTestId('signUpButton');
        fireEvent.press(signUpButton);

        expect(navigateMock).toHaveBeenCalledWith('SignUp');
    });

    it('renders an alert object on submitting valid credentials', async () => {
        signInWithEmailAndPassword.mockResolvedValue({
            user: { email: 'validEmail@validAddress.com' }
        });
        const navigateMock = jest.fn();
        const { getByTestId } = render(<LoginScreen navigation={{ navigate: navigateMock }} />);
        
        const passwordInput = getByTestId('passwordInput');
        const emailInput = getByTestId('emailInput'); 
        const loginButton = getByTestId('loginButton');

        fireEvent.changeText(passwordInput, 'Valid!Password1');
        fireEvent.changeText(emailInput, 'validEmail@validAddress.com');
        fireEvent.press(loginButton);

        await waitFor(() => {
            const alert = getByTestId('alert');
            const alertLabel = getByTestId('alertLabel');
            const alertButton = getByTestId('alertButton');
            const alertButtonLabel = getByTestId('alertButtonLabel');

            expect(alert).toBeTruthy();
            expect(alertLabel).toBeTruthy();
            expect(alertLabel.props.children).toBe('User signed in successfully');
            expect(alertButton).toBeTruthy();
            expect(alertButtonLabel).toBeTruthy();
            expect(alertButtonLabel.props.children).toBe('OK');

            fireEvent.press(alertButton);

            expect(navigateMock).toHaveBeenCalledWith('MainTab');
            });
    });

    it('renders an alert object on error from dbfunction', async () => {
        const errorMessage = "Invalid credentials";
        signInWithEmailAndPassword.mockRejectedValue(new Error(errorMessage));

        const navigateMock = jest.fn();
        const { getByTestId } = render(<LoginScreen navigation={{ navigate: navigateMock }} />);
        
        const passwordInput = getByTestId('passwordInput');
        const emailInput = getByTestId('emailInput'); 
        const loginButton = getByTestId('loginButton');
        fireEvent.changeText(passwordInput, 'Valid!Password1');
        fireEvent.changeText(emailInput, 'validEmail@validAddress.com');
        fireEvent.press(loginButton);

        await waitFor(() => {
            const alert = getByTestId('alert');
            const alertLabel = getByTestId('alertLabel');
            const alertButton = getByTestId('alertButton');
            const alertButtonLabel = getByTestId('alertButtonLabel');

            expect(alert).toBeTruthy();
            expect(alertLabel).toBeTruthy();
            expect(alertLabel.props.children).toBe(`${errorMessage}`);
            expect(alertButton).toBeTruthy();
            expect(alertButtonLabel).toBeTruthy();
            expect(alertButtonLabel.props.children).toBe('OK');
            fireEvent.press(alertButton);

            expect(navigateMock).not.toHaveBeenCalledWith('MainTab');
            });
    });
});