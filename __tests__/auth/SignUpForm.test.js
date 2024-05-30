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
  it('validates email field with invalid input (no @ or . phrase)', async () => {
    const { getByPlaceholderText, getByTestId, getByText } = render(<SignUpForm navigation={{ navigate: jest.fn() }} route={{ params: { isAdminSignup: false } }} />);
    
    const emailInput = getByTestId('emailInput');
    const signUpButton = getByTestId('signUpButton');

    fireEvent.changeText(emailInput, 'invalid-email');
    fireEvent.press(signUpButton);

    await waitFor(() => {
        const emailError = getByTestId('emailError');
        expect(emailError).toBeTruthy();
        expect(emailError.props.children).toBe('Invalid email address');
        });
    });
    it('validates email field with invalid input (with no . phrase)', async () => {
        const { getByPlaceholderText, getByTestId, getByText } = render(<SignUpForm navigation={{ navigate: jest.fn() }} route={{ params: { isAdminSignup: false } }} />);
        
        const emailInput = getByTestId('emailInput');
        const signUpButton = getByTestId('signUpButton');
    
        fireEvent.changeText(emailInput, 'valid-email@invalid-address');
        fireEvent.press(signUpButton);
    
        await waitFor(() => {
            const emailError = getByTestId('emailError');
            expect(emailError).toBeTruthy();
            expect(emailError.props.children).toBe('Invalid email address');
            });
        });
    it('validates email field with invalid input (with short . phrase)', async () => {
        const { getByPlaceholderText, getByTestId, getByText } = render(<SignUpForm navigation={{ navigate: jest.fn() }} route={{ params: { isAdminSignup: false } }} />);
        
        const emailInput = getByTestId('emailInput');
        const signUpButton = getByTestId('signUpButton');
    
        fireEvent.changeText(emailInput, 'valid-email@invalidAddress.f');
        fireEvent.press(signUpButton);
    
        await waitFor(() => {
            const emailError = getByTestId('emailError');
            expect(emailError).toBeTruthy();
            expect(emailError.props.children).toBe('Invalid email address');
            });
        });
    it('validates email field with invalid input (with . phrase with invalid chars)', async () => {
        const { getByPlaceholderText, getByTestId, getByText } = render(<SignUpForm navigation={{ navigate: jest.fn() }} route={{ params: { isAdminSignup: false } }} />);
        
        const emailInput = getByTestId('emailInput');
        const signUpButton = getByTestId('signUpButton');
    
        fireEvent.changeText(emailInput, 'valid-email@invalid*address.com');
        fireEvent.press(signUpButton);
    
        await waitFor(() => {
            const emailError = getByTestId('emailError');
            expect(emailError).toBeTruthy();
            expect(emailError.props.children).toBe('Invalid email address');
            });
        });
    it('validates email field with invalid input (with invalid first phrase)', async () => {
        const { getByPlaceholderText, getByTestId, getByText } = render(<SignUpForm navigation={{ navigate: jest.fn() }} route={{ params: { isAdminSignup: false } }} />);
        
        const emailInput = getByTestId('emailInput');
        const signUpButton = getByTestId('signUpButton');
    
        fireEvent.changeText(emailInput, 'invalid*&email@validAddress.com');
        fireEvent.press(signUpButton);
    
        await waitFor(() => {
            const emailError = getByTestId('emailError');
            expect(emailError).toBeTruthy();
            expect(emailError.props.children).toBe('Invalid email address');
            });
        });
    it('validates email field with valid input', async () => {
        const { getByPlaceholderText, getByTestId, getByText, queryByTestId } = render(<SignUpForm navigation={{ navigate: jest.fn() }} route={{ params: { isAdminSignup: false } }} />);
        
        const emailInput = getByTestId('emailInput');
        const signUpButton = getByTestId('signUpButton');
    
        fireEvent.changeText(emailInput, 'validEmail@validAddress.com');
        fireEvent.press(signUpButton);
    
        await waitFor(() => {
            expect(queryByTestId('emailError')).toBeNull();
            });
        });

    it('validates password field without input', async () => {
        const { getByPlaceholderText, getByTestId, getByText } = render(<SignUpForm navigation={{ navigate: jest.fn() }} route={{ params: { isAdminSignup: false } }} />);
        
        const passwordInput = getByTestId('passwordInput');
        const signUpButton = getByTestId('signUpButton');
    
        fireEvent.changeText(passwordInput, '');
        fireEvent.press(signUpButton);

        await waitFor(() => {
            const passwordError = getByTestId('passwordError');
            expect(passwordError).toBeTruthy();
            expect(passwordError.props.children).toBe('Password is required');
            });
        });

    it('validates password field with invalid input 5 characters', async () => {
        const { getByPlaceholderText, getByTestId, getByText } = render(<SignUpForm navigation={{ navigate: jest.fn() }} route={{ params: { isAdminSignup: false } }} />);
        
        const passwordInput = getByTestId('passwordInput');
        const signUpButton = getByTestId('signUpButton');
    
        fireEvent.changeText(passwordInput, 'inval');
        fireEvent.press(signUpButton);
    
        await waitFor(() => {
            const passwordError = getByTestId('passwordError');
            expect(passwordError).toBeTruthy();
            expect(passwordError.props.children).toBe('Password must be at least 6 characters');
            });
        });

    it('validates password field with invalid input equal to 6 characters', async () => {
        const { getByPlaceholderText, getByTestId, getByText } = render(<SignUpForm navigation={{ navigate: jest.fn() }} route={{ params: { isAdminSignup: false } }} />);
        
        const passwordInput = getByTestId('passwordInput');
        const signUpButton = getByTestId('signUpButton');
    
        fireEvent.changeText(passwordInput, 'invali');
        fireEvent.press(signUpButton);
    
        await waitFor(() => {
            const passwordError = getByTestId('passwordError');
            expect(passwordError).toBeTruthy();
            expect(passwordError.props.children).toBe('Password must contain at least one uppercase letter');
            });
        });

    it('validates password field with invalid input no lowercase letters', async () => {
        const { getByPlaceholderText, getByTestId, getByText } = render(<SignUpForm navigation={{ navigate: jest.fn() }} route={{ params: { isAdminSignup: false } }} />);
        
        const passwordInput = getByTestId('passwordInput');
        const signUpButton = getByTestId('signUpButton');
    
        fireEvent.changeText(passwordInput, 'INVALID-PASSWORD1');
        fireEvent.press(signUpButton);
    
        await waitFor(() => {
            const passwordError = getByTestId('passwordError');
            expect(passwordError).toBeTruthy();
            expect(passwordError.props.children).toBe('Password must contain at least one lowercase letter');
            });
        });

    it('validates password field with invalid input no numbers', async () => {
        const { getByPlaceholderText, getByTestId, getByText } = render(<SignUpForm navigation={{ navigate: jest.fn() }} route={{ params: { isAdminSignup: false } }} />);
        
        const passwordInput = getByTestId('passwordInput');
        const signUpButton = getByTestId('signUpButton');
    
        fireEvent.changeText(passwordInput, 'Invalid-password');
        fireEvent.press(signUpButton);
    
        await waitFor(() => {
            const passwordError = getByTestId('passwordError');
            expect(passwordError).toBeTruthy();
            expect(passwordError.props.children).toBe('Password must contain at least one number');
            });
        });
        
    it('validates password field with invalid input no special characters', async () => {
        const { getByPlaceholderText, getByTestId, getByText } = render(<SignUpForm navigation={{ navigate: jest.fn() }} route={{ params: { isAdminSignup: false } }} />);
        
        const passwordInput = getByTestId('passwordInput');
        const signUpButton = getByTestId('signUpButton');
    
        fireEvent.changeText(passwordInput, 'invalidPassword1');
        fireEvent.press(signUpButton);
    
        await waitFor(() => {
            const passwordError = getByTestId('passwordError');
            expect(passwordError).toBeTruthy();
            expect(passwordError.props.children).toBe('Password must contain at least one special character');
            });
        });

    it('validates password field with invalid input no uppercase letters', async () => {
        const { getByPlaceholderText, getByTestId, getByText } = render(<SignUpForm navigation={{ navigate: jest.fn() }} route={{ params: { isAdminSignup: false } }} />);
        
        const passwordInput = getByTestId('passwordInput');
        const signUpButton = getByTestId('signUpButton');
    
        fireEvent.changeText(passwordInput, 'invalid-password1');
        fireEvent.press(signUpButton);
    
        await waitFor(() => {
            const passwordError = getByTestId('passwordError');
            expect(passwordError).toBeTruthy();
            expect(passwordError.props.children).toBe('Password must contain at least one uppercase letter');
            });
        });
    it('validates password field with valid input', async () => {
        const { getByPlaceholderText, getByTestId, getByText, queryByTestId } = render(<SignUpForm navigation={{ navigate: jest.fn() }} route={{ params: { isAdminSignup: false } }} />);
        
        const passwordInput = getByTestId('passwordInput');
        const signUpButton = getByTestId('signUpButton');
    
        fireEvent.changeText(passwordInput, 'Valid!Password1');
        fireEvent.press(signUpButton);
    
        await waitFor(() => {
            expect(queryByTestId('passwordError')).toBeNull();
            });
      });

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