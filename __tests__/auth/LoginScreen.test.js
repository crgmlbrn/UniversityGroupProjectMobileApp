import React from 'react';
import { render } from '@testing-library/react-native';
import LoginScreen from '../../src/screens/auth/LoginScreen';

jest.mock('../../src/services/FirebaseAuth', () => ({
    signInWithEmailAndPassword: jest.fn(),
  }));

describe('LoginScreen tests', ()=>{
    it('renders correctly', () => {
        const { getByPlaceholderText, getByText, getAllByText } = render(<LoginScreen navigation={{ navigate: jest.fn() }} />);
        
        expect(getByPlaceholderText('Email')).toBeTruthy();
        expect(getByPlaceholderText('Password')).toBeTruthy();
        expect(getByText("Don't have an account?")).toBeTruthy();
        expect(getByText('Sign Up')).toBeTruthy();

        const loginElements = getAllByText('Login');
        expect(loginElements).toHaveLength(2);
      });
});