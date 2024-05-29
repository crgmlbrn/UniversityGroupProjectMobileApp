//Created by Hal
//Test file to test functionality of LoginScreen.js
import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import LoginScreen from '../../src/screens/auth/LoginScreen';
import { signInWithEmailAndPassword } from '../../src/services/FirebaseAuth';

jest.mock('../../src/services/FirebaseAuth', () => ({
    signInWithEmailAndPassword: jest.fn(),
}));

describe('LoginScreen tests', ()=>{
    beforeEach(() => {
        jest.clearAllMocks(); // Clear any previous mock calls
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
    it('validates email field without input', async () => {
        const { getByPlaceholderText, getByTestId, getByText } = render(<LoginScreen navigation={{ navigate: jest.fn() }} />);
        
        const emailInput = getByTestId('emailInput');
        const loginButton = getByTestId('loginButton');

        fireEvent.changeText(emailInput, '');
        fireEvent.press(loginButton);

        await waitFor(() => {
            const emailError = getByTestId('emailError');
            expect(emailError).toBeTruthy();
            expect(emailError.props.children).toBe('Email is required');
          });
      });

    it('validates email field with invalid input (no @ or . phrase)', async () => {
    const { getByPlaceholderText, getByTestId, getByText } = render(<LoginScreen navigation={{ navigate: jest.fn() }} />);
    
    const emailInput = getByTestId('emailInput');
    const loginButton = getByTestId('loginButton');

    fireEvent.changeText(emailInput, 'invalid-email');
    fireEvent.press(loginButton);

    await waitFor(() => {
        const emailError = getByTestId('emailError');
        expect(emailError).toBeTruthy();
        expect(emailError.props.children).toBe('Invalid email address');
        });
    });
    it('validates email field with invalid input (with no . phrase)', async () => {
        const { getByPlaceholderText, getByTestId, getByText } = render(<LoginScreen navigation={{ navigate: jest.fn() }} />);
        
        const emailInput = getByTestId('emailInput');
        const loginButton = getByTestId('loginButton');
    
        fireEvent.changeText(emailInput, 'valid-email@invalid-address');
        fireEvent.press(loginButton);
    
        await waitFor(() => {
            const emailError = getByTestId('emailError');
            expect(emailError).toBeTruthy();
            expect(emailError.props.children).toBe('Invalid email address');
            });
        });
    it('validates email field with invalid input (with short . phrase)', async () => {
        const { getByPlaceholderText, getByTestId, getByText } = render(<LoginScreen navigation={{ navigate: jest.fn() }} />);
        
        const emailInput = getByTestId('emailInput');
        const loginButton = getByTestId('loginButton');
    
        fireEvent.changeText(emailInput, 'valid-email@invalidAddress.f');
        fireEvent.press(loginButton);
    
        await waitFor(() => {
            const emailError = getByTestId('emailError');
            expect(emailError).toBeTruthy();
            expect(emailError.props.children).toBe('Invalid email address');
            });
        });
    it('validates email field with invalid input (with . phrase with invalid chars)', async () => {
        const { getByPlaceholderText, getByTestId, getByText } = render(<LoginScreen navigation={{ navigate: jest.fn() }} />);
        
        const emailInput = getByTestId('emailInput');
        const loginButton = getByTestId('loginButton');
    
        fireEvent.changeText(emailInput, 'valid-email@invalid*address.com');
        fireEvent.press(loginButton);
    
        await waitFor(() => {
            const emailError = getByTestId('emailError');
            expect(emailError).toBeTruthy();
            expect(emailError.props.children).toBe('Invalid email address');
            });
        });
    it('validates email field with invalid input (with invalid first phrase)', async () => {
        const { getByPlaceholderText, getByTestId, getByText } = render(<LoginScreen navigation={{ navigate: jest.fn() }} />);
        
        const emailInput = getByTestId('emailInput');
        const loginButton = getByTestId('loginButton');
    
        fireEvent.changeText(emailInput, 'invalid*&email@validAddress.com');
        fireEvent.press(loginButton);
    
        await waitFor(() => {
            const emailError = getByTestId('emailError');
            expect(emailError).toBeTruthy();
            expect(emailError.props.children).toBe('Invalid email address');
            });
        });
    it('validates email field with valid input', async () => {
        const { getByPlaceholderText, getByTestId, getByText, queryByTestId } = render(<LoginScreen navigation={{ navigate: jest.fn() }} />);
        
        const emailInput = getByTestId('emailInput');
        const loginButton = getByTestId('loginButton');
    
        fireEvent.changeText(emailInput, 'validEmail@validAddress.com');
        fireEvent.press(loginButton);
    
        await waitFor(() => {
            expect(queryByTestId('emailError')).toBeNull();
            });
        });

    it('validates password field without input', async () => {
        const { getByPlaceholderText, getByTestId, getByText } = render(<LoginScreen navigation={{ navigate: jest.fn() }} />);
        
        const passwordInput = getByTestId('passwordInput');
        const loginButton = getByTestId('loginButton');
    
        fireEvent.changeText(passwordInput, '');
        fireEvent.press(loginButton);

        await waitFor(() => {
            const passwordError = getByTestId('passwordError');
            expect(passwordError).toBeTruthy();
            expect(passwordError.props.children).toBe('Password is required');
            });
        });

    it('validates password field with invalid input 5 characters', async () => {
        const { getByPlaceholderText, getByTestId, getByText } = render(<LoginScreen navigation={{ navigate: jest.fn() }} />);
        
        const passwordInput = getByTestId('passwordInput');
        const loginButton = getByTestId('loginButton');
    
        fireEvent.changeText(passwordInput, 'inval');
        fireEvent.press(loginButton);
    
        await waitFor(() => {
            const passwordError = getByTestId('passwordError');
            expect(passwordError).toBeTruthy();
            expect(passwordError.props.children).toBe('Password must be at least 6 characters');
            });
        });

    it('validates password field with invalid input equal to 6 characters', async () => {
        const { getByPlaceholderText, getByTestId, getByText } = render(<LoginScreen navigation={{ navigate: jest.fn() }} />);
        
        const passwordInput = getByTestId('passwordInput');
        const loginButton = getByTestId('loginButton');
    
        fireEvent.changeText(passwordInput, 'invali');
        fireEvent.press(loginButton);
    
        await waitFor(() => {
            const passwordError = getByTestId('passwordError');
            expect(passwordError).toBeTruthy();
            expect(passwordError.props.children).toBe('Password must contain at least one uppercase letter');
            });
        });

    it('validates password field with invalid input no lowercase letters', async () => {
        const { getByPlaceholderText, getByTestId, getByText } = render(<LoginScreen navigation={{ navigate: jest.fn() }} />);
        
        const passwordInput = getByTestId('passwordInput');
        const loginButton = getByTestId('loginButton');
    
        fireEvent.changeText(passwordInput, 'INVALID-PASSWORD1');
        fireEvent.press(loginButton);
    
        await waitFor(() => {
            const passwordError = getByTestId('passwordError');
            expect(passwordError).toBeTruthy();
            expect(passwordError.props.children).toBe('Password must contain at least one lowercase letter');
            });
        });

    it('validates password field with invalid input no numbers', async () => {
        const { getByPlaceholderText, getByTestId, getByText } = render(<LoginScreen navigation={{ navigate: jest.fn() }} />);
        
        const passwordInput = getByTestId('passwordInput');
        const loginButton = getByTestId('loginButton');
    
        fireEvent.changeText(passwordInput, 'Invalid-password');
        fireEvent.press(loginButton);
    
        await waitFor(() => {
            const passwordError = getByTestId('passwordError');
            expect(passwordError).toBeTruthy();
            expect(passwordError.props.children).toBe('Password must contain at least one number');
            });
        });
        
    it('validates password field with invalid input no special characters', async () => {
        const { getByPlaceholderText, getByTestId, getByText } = render(<LoginScreen navigation={{ navigate: jest.fn() }} />);
        
        const passwordInput = getByTestId('passwordInput');
        const loginButton = getByTestId('loginButton');
    
        fireEvent.changeText(passwordInput, 'invalidPassword1');
        fireEvent.press(loginButton);
    
        await waitFor(() => {
            const passwordError = getByTestId('passwordError');
            expect(passwordError).toBeTruthy();
            expect(passwordError.props.children).toBe('Password must contain at least one special character');
            });
        });

    it('validates password field with invalid input no uppercase letters', async () => {
        const { getByPlaceholderText, getByTestId, getByText } = render(<LoginScreen navigation={{ navigate: jest.fn() }} />);
        
        const passwordInput = getByTestId('passwordInput');
        const loginButton = getByTestId('loginButton');
    
        fireEvent.changeText(passwordInput, 'invalid-password1');
        fireEvent.press(loginButton);
    
        await waitFor(() => {
            const passwordError = getByTestId('passwordError');
            expect(passwordError).toBeTruthy();
            expect(passwordError.props.children).toBe('Password must contain at least one uppercase letter');
            });
        });
    it('validates password field with valid input', async () => {
        const { getByPlaceholderText, getByTestId, getByText, queryByTestId } = render(<LoginScreen navigation={{ navigate: jest.fn() }} />);
        
        const passwordInput = getByTestId('passwordInput');
        const loginButton = getByTestId('loginButton');
    
        fireEvent.changeText(passwordInput, 'Valid!Password1');
        fireEvent.press(loginButton);
    
        await waitFor(() => {
            expect(queryByTestId('passwordError')).toBeNull();
            });
        });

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