import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import UserDetailsForm from '../../src/screens/auth/UserDetailsForm';
import { saveDetailsToDB } from '../../src/services/FirebaseDB';
import auth from '@react-native-firebase/auth';

jest.mock('../../src/services/FirebaseDB', () => ({
    saveDetailsToDB: jest.fn(),
}));

jest.mock('@react-native-firebase/auth', () => ({
    __esModule: true,
    default: jest.fn(() => ({
        currentUser: {
            uid: '12345',
        },
    })),
}));

describe('UserDetailsForm tests', ()=>{
    it('renders correctly', () => {
        const { getByTestId, getByPlaceholderText, queryByTestId, getByText } = render(
          <UserDetailsForm navigation={{ navigate: jest.fn() }} />
        );

        expect(getByTestId('userDetailsTitle')).toBeTruthy();
        expect(getByTestId('nameInput')).toBeTruthy();
        expect(getByPlaceholderText('Name')).toBeTruthy();
        expect(getByTestId('heightInput')).toBeTruthy();
        expect(getByPlaceholderText('Height')).toBeTruthy();
        expect(getByTestId('weightInput')).toBeTruthy();
        expect(getByPlaceholderText('Weight')).toBeTruthy();
        expect(getByTestId('newsletterLabel')).toBeTruthy();
        expect(getByText('Receive Newsletters')).toBeTruthy();
        expect(getByTestId('newsletterSwitch')).toBeTruthy();
        expect(getByTestId('submitButton')).toBeTruthy();
        expect(getByTestId('submitButtonLabel')).toBeTruthy();
        expect(getByText('Submit')).toBeTruthy();

        expect(queryByTestId('nameError')).toBeNull();
        expect(queryByTestId('heightError')).toBeNull();
        expect(queryByTestId('weightError')).toBeNull();
        expect(queryByTestId('alert')).toBeNull(); 
    });
});