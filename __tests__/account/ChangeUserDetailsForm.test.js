//Created by Hal
//Test file for checking the functionlity of ChangeUserDetailsForm.js
import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import auth from '@react-native-firebase/auth';
import ChangeUserDetails from '../../src/screens/account/ChangeUserDetailsForm';
import {reauthenticateUser} from '../../src/services/FirebaseAuth';
import {updateUserDetails} from '../../src/services/FirebaseDB';

jest.mock('../../src/services/FirebaseAuth', () => ({
    reauthenticateUser: jest.fn(),
}));

jest.mock('../../src/services/FirebaseDB', () => ({
    updateUserDetails: jest.fn(),
}));

jest.mock('@react-native-firebase/auth', () => ({
    __esModule: true,
    default: jest.fn(() => ({
        currentUser: {
            uid: '12345',
        },
    })),
}));

describe('ChangeUserDetailsForm tests', ()=>{
    it('renders correctly', async () => {
        const { getByTestId, getByText, queryByTestId } = render(
            <ChangeUserDetails 
                route={{ params: { 
                    userDetails: { height: '170', weight: '70' }, 
                    userEmail: 'test@example.com' 
                }}}
                navigation={{ navigate: jest.fn() }} 
            />
        );

        const userDetailsTitle = getByTestId('userDetialsTitle');
        expect(userDetailsTitle).toBeTruthy();
        expect(userDetailsTitle.props.children).toBe('Change Personal info');

        await waitFor(() => {
            const emailInput = getByTestId('emailInput');
            expect(emailInput).toBeTruthy();
            expect(emailInput.props.value).toBe('test@example.com');

            const weightInput = getByTestId('weightInput');
            expect(weightInput).toBeTruthy();
            expect(weightInput.props.value).toBe('70');

            const heightInput = getByTestId('heightInput');
            expect(heightInput).toBeTruthy();
            expect(heightInput.props.value).toBe('170');
        });

        expect(getByText('Email Address')).toBeTruthy();
        expect(getByTestId('emailLabel')).toBeTruthy();
        expect(getByText('Weight(kg)')).toBeTruthy();
        expect(getByTestId('weightLabel')).toBeTruthy();
        expect(getByText('Height(cm)')).toBeTruthy();
        expect(getByTestId('heightLabel')).toBeTruthy();
        expect(getByText('Password')).toBeTruthy();
        expect(getByTestId('passwordLabel')).toBeTruthy();

        expect(getByTestId('submitButton')).toBeTruthy();
        const submitButtonLabel = getByTestId('submitButtonLabel');
        expect(submitButtonLabel).toBeTruthy();
        expect(submitButtonLabel.props.children).toBe('Change User Details');

        // Ensure error messages and alert are initially not present
        expect(queryByTestId('emailError')).toBeNull();
        expect(queryByTestId('weightError')).toBeNull();
        expect(queryByTestId('heightError')).toBeNull();
        expect(queryByTestId('passwordError')).toBeNull();
        expect(queryByTestId('alert')).toBeNull();
    });
});