//Created by Hal
//Test file for checking the functionlity of ChangePasswordForm.js
import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import auth from '@react-native-firebase/auth';
import ChangePassword from '../../src/screens/account/ChangePasswordForm';
import {reauthenticateUser, updatePassword} from '../../src/services/FirebaseAuth';

jest.mock('../../src/services/FirebaseAuth', () => ({
    reauthenticateUser: jest.fn(),
    updatePassword: jest.fn(),
}));

jest.mock('@react-native-firebase/auth', () => ({
    __esModule: true,
    default: jest.fn(() => ({
        currentUser: {
            uid: '12345',
        },
    })),
}));

describe('ChangePasswordForm tests', ()=>{
    it('renders correctly', () => {
        const { getByTestId, getByPlaceholderText, queryByTestId } = render(
            <ChangePassword navigation={{ navigate: jest.fn() }} />
        );

        const changePasswordTitle = getByTestId('changePasswordTitle');
        expect(changePasswordTitle).toBeTruthy();
        expect(changePasswordTitle.props.children).toBe('Change Password');
        
        expect(getByTestId('currentPasswordInput')).toBeTruthy();
        expect(getByTestId('newPasswordInput')).toBeTruthy();
        expect(getByTestId('confirmNewPasswordInput')).toBeTruthy();
        expect(getByPlaceholderText('Current Password')).toBeTruthy();
        expect(getByPlaceholderText('New Password')).toBeTruthy();
        expect(getByPlaceholderText('Confirm New Password')).toBeTruthy();
        
        
        expect(getByTestId('submitButton')).toBeTruthy();
        const submitButtonLabel = getByTestId('submitButtonLabel');
        expect(submitButtonLabel).toBeTruthy();
        expect(submitButtonLabel.props.children).toBe('Change Password');
        
        expect(queryByTestId('currentPasswordError')).toBeNull();
        expect(queryByTestId('newPasswordError')).toBeNull();
        expect(queryByTestId('confirmNewPasswordError')).toBeNull();
        expect(queryByTestId('alert')).toBeNull();
    });

    it('validates currentPassword field without input', async () => {
        const { getByTestId} = render(<ChangePassword navigation={{ navigate: jest.fn() }} />);
        
        const currentPasswordInput = getByTestId('currentPasswordInput');
        const submitButton = getByTestId('submitButton');

        fireEvent.changeText(currentPasswordInput, '');
        fireEvent.press(submitButton);

        await waitFor(() => {
            const currentPasswordError = getByTestId('currentPasswordError');
            expect(currentPasswordError).toBeTruthy();
            expect(currentPasswordError.props.children).toBe('Current password cannot be empty');
          });
      });
    
    it('validates currentPassword field with input', async () => {
    const { getByTestId, queryByTestId} = render(<ChangePassword navigation={{ navigate: jest.fn() }} />);
    
    const currentPasswordInput = getByTestId('currentPasswordInput');
    const submitButton = getByTestId('submitButton');

    fireEvent.changeText(currentPasswordInput, 'Password');
    fireEvent.press(submitButton);

    await waitFor(() => {
        expect(queryByTestId('currentPasswordError')).toBeNull();
        });
    });

});
