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


    const validationCases = [
        { field: 'currentPassword', value: '', expectedError: 'Current password cannot be empty' },
        { field: 'currentPassword', value: 'ValidPassword', expectedError: null },
        
        { field: 'newPassword', value: '', expectedError: 'New password cannot be empty' },
        { field: 'newPassword', value: 'inval', expectedError: 'New password must be at least 6 characters long' },
        { field: 'newPassword', value: 'invali', expectedError: 'New password must contain at least one uppercase letter' },
        { field: 'newPassword', value: 'INVALID-PASSWORD1', expectedError: 'New password must contain at least one lowercase letter' },
        { field: 'newPassword', value: 'Invalid-password', expectedError: 'New password must contain at least one number' },
        { field: 'newPassword', value: 'invalidPassword1', expectedError: 'New password must contain at least one special character' },
        { field: 'newPassword', value: 'invalid-password1', expectedError: 'New password must contain at least one uppercase letter' },
        { field: 'newPassword', value: 'Valid!Password1', expectedError: null },
        ];
        
        test.each(validationCases)(
        'validates $field field with value "$value"',
        async ({ field, value, expectedError }) => {
            const { getByTestId, queryByTestId } = render(<ChangePassword navigation={{ navigate: jest.fn() }} />);
            const input = getByTestId(`${field}Input`);
            const submitButton = getByTestId('submitButton');
        
            fireEvent.changeText(input, value);
            fireEvent.press(submitButton);
        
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

        const confirmNewPasswordCases = [
            { field: 'confirmNewPassword', value: '', expectedError: 'Confirm new password cannot be empty' },
            { field: 'confirmNewPassword', value: 'Different password', expectedError: 'Passwords do not match' },
            { field: 'confirmNewPassword', value: 'Valid!Password1', expectedError: null },
            ];
            
            test.each(confirmNewPasswordCases)(
            'validates $field field with value "$value"',
            async ({ field, value, expectedError }) => {
                const { getByTestId, queryByTestId } = render(<ChangePassword navigation={{ navigate: jest.fn() }} />);
                const input = getByTestId(`${field}Input`);
                const newPasswordInput = getByTestId('newPasswordInput');
                const submitButton = getByTestId('submitButton');
                
                fireEvent.changeText(newPasswordInput, 'Valid!Password1')
                fireEvent.changeText(input, value);
                fireEvent.press(submitButton);
            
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

            it('renders CustomAlert and message for valid input correctly', async () => {
                const reauthenticateUserMock = jest.fn().mockResolvedValue(true);
                reauthenticateUser.mockImplementation(reauthenticateUserMock);
                updatePassword.mockResolvedValue();
                const navigateMock = jest.fn();
                const { getByTestId, getByPlaceholderText, queryByTestId, findByTestId } = render(
                    <ChangePassword navigation={{ navigate: navigateMock}} />
                );
            
                const currentPasswordInput = getByTestId('currentPasswordInput');
                const newPasswordInput = getByTestId('newPasswordInput');
                const confirmNewPasswordInput = getByTestId('confirmNewPasswordInput');
                const submitButton = getByTestId('submitButton');
            
                fireEvent.changeText(currentPasswordInput, 'ValidPassword');
                fireEvent.changeText(newPasswordInput, 'Valid!Password1');
                fireEvent.changeText(confirmNewPasswordInput, 'Valid!Password1');
            
            
                fireEvent.press(submitButton);
            
                await waitFor(async () => {
                    const alert = await findByTestId('alert');
                    const alertLabel = getByTestId('alertLabel');
                    const alertButton = getByTestId('alertButton');
                    const alertButtonLabel = getByTestId('alertButtonLabel');
            
                    expect(alert).toBeTruthy();
                    expect(alertLabel).toBeTruthy();
                    expect(alertLabel.props.children).toBe('Password updated successfully');
                    expect(alertButton).toBeTruthy();
                    expect(alertButtonLabel).toBeTruthy();
                    expect(alertButtonLabel.props.children).toBe('OK');
            
                    fireEvent.press(alertButton);
            
                    expect(navigateMock).toHaveBeenCalledWith('ViewAccount');
                });
            });

            it('renders CustomAlert and message for valid input correctly without reauthentication', async () => {
                const reauthenticateUserMock = jest.fn().mockResolvedValue(false);
                reauthenticateUser.mockImplementation(reauthenticateUserMock);
                const navigateMock = jest.fn();
                const { getByTestId, getByPlaceholderText, queryByTestId, findByTestId } = render(
                    <ChangePassword navigation={{ navigate: navigateMock}} />
                );
            
                const currentPasswordInput = getByTestId('currentPasswordInput');
                const newPasswordInput = getByTestId('newPasswordInput');
                const confirmNewPasswordInput = getByTestId('confirmNewPasswordInput');
                const submitButton = getByTestId('submitButton');
            
                fireEvent.changeText(currentPasswordInput, 'ValidPassword');
                fireEvent.changeText(newPasswordInput, 'Valid!Password1');
                fireEvent.changeText(confirmNewPasswordInput, 'Valid!Password1');
            
            
                fireEvent.press(submitButton);
            
                await waitFor(async () => {
                    const alert = await findByTestId('alert');
                    const alertLabel = getByTestId('alertLabel');
                    const alertButton = getByTestId('alertButton');
                    const alertButtonLabel = getByTestId('alertButtonLabel');
            
                    expect(alert).toBeTruthy();
                    expect(alertLabel).toBeTruthy();
                    expect(alertLabel.props.children).toBe('Failed to check current password. Try again.');
                    expect(alertButton).toBeTruthy();
                    expect(alertButtonLabel).toBeTruthy();
                    expect(alertButtonLabel.props.children).toBe('OK');
            
                    fireEvent.press(alertButton);
            
                    expect(navigateMock).not.toHaveBeenCalled();
                });
            });

            it('renders CustomAlert and message for valid input correctly with errors', async () => {
                const reauthenticateUserMock = jest.fn().mockResolvedValue(true);
                reauthenticateUser.mockImplementation(reauthenticateUserMock);
                updatePassword.mockRejectedValue(new Error());
                const navigateMock = jest.fn();
                const { getByTestId, findByTestId } = render(
                    <ChangePassword navigation={{ navigate: navigateMock}} />
                );
            
                const currentPasswordInput = getByTestId('currentPasswordInput');
                const newPasswordInput = getByTestId('newPasswordInput');
                const confirmNewPasswordInput = getByTestId('confirmNewPasswordInput');
                const submitButton = getByTestId('submitButton');
            
                fireEvent.changeText(currentPasswordInput, 'ValidPassword');
                fireEvent.changeText(newPasswordInput, 'Valid!Password1');
                fireEvent.changeText(confirmNewPasswordInput, 'Valid!Password1');
            
            
                fireEvent.press(submitButton);
            
                await waitFor(async () => {
                    const alert = await findByTestId('alert');
                    const alertLabel = getByTestId('alertLabel');
                    const alertButton = getByTestId('alertButton');
                    const alertButtonLabel = getByTestId('alertButtonLabel');
            
                    expect(alert).toBeTruthy();
                    expect(alertLabel).toBeTruthy();
                    expect(alertLabel.props.children).toBe('Failed to update password');
                    expect(alertButton).toBeTruthy();
                    expect(alertButtonLabel).toBeTruthy();
                    expect(alertButtonLabel.props.children).toBe('OK');
            
                    fireEvent.press(alertButton);
            
                    expect(navigateMock).not.toHaveBeenCalled();
                });
            });
        

});


