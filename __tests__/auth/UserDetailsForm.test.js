//Created by Hal
//Test file for checking the functionlity of UserDetailsForm.js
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

    const validationCases = [
        { field: 'name', value: '', expectedError: 'Name is required' },
        { field: 'name', value: 'Invalid6', expectedError: 'Name should only contain letters' },
        { field: 'name', value: 'Invalid&&', expectedError: 'Name should only contain letters' },
        { field: 'name', value: 'Valid Name', expectedError: null },
      
        { field: 'height', value: '', expectedError: 'Height is required' },
        { field: 'height', value: '-1000', expectedError: 'Height should be a positive number' },
        { field: 'height', value: '-1', expectedError: 'Height should be a positive number' },
        { field: 'height', value: '0', expectedError: 'Height should be a positive number' },
        { field: 'height', value: 'Invalid', expectedError: 'Height should be a positive number' },
        { field: 'height', value: '0.1', expectedError: null },
        { field: 'height', value: '200', expectedError: null },
      
        { field: 'weight', value: '', expectedError: 'Weight is required' },
        { field: 'weight', value: '-1000', expectedError: 'Weight should be a positive number' },
        { field: 'weight', value: '-1', expectedError: 'Weight should be a positive number' },
        { field: 'weight', value: '0', expectedError: 'Weight should be a positive number' },
        { field: 'weight', value: 'Invalid', expectedError: 'Weight should be a positive number' },
        { field: 'weight', value: '0.1', expectedError: null },
        { field: 'weight', value: '200', expectedError: null },
      ];
      
      test.each(validationCases)(
        'validates $field field with value "$value"',
        async ({ field, value, expectedError }) => {
          const { getByTestId, queryByTestId } = render(<UserDetailsForm navigation={{ navigate: jest.fn() }} />);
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

      it('saves user details (newsletter false)', async () => {
        const { getByTestId, getByPlaceholderText } = render(
            <UserDetailsForm navigation={{ navigate: jest.fn() }} />
        );

        const nameInput = getByTestId('nameInput');
        const heightInput = getByTestId('heightInput');
        const weightInput = getByTestId('weightInput');
        const newsletterSwitch = getByTestId('newsletterSwitch');
        const submitButton = getByTestId('submitButton');

        fireEvent.changeText(nameInput, 'Valid Name');
        fireEvent.changeText(heightInput, '180');
        fireEvent.changeText(weightInput, '75');

        fireEvent(newsletterSwitch, 'valueChange', false);

        fireEvent.press(submitButton);

        await waitFor(() => {
            expect(saveDetailsToDB).toHaveBeenCalledWith('12345', {
                name: 'Valid Name',
                height: '180',
                weight: '75',
                newsletter: false,
                appliedForPT: false,
            });
        });
    });
        it('saves user details (newsletter true)', async () => {
            const { getByTestId, getByPlaceholderText } = render(
                <UserDetailsForm navigation={{ navigate: jest.fn() }} />
            );

            const nameInput = getByTestId('nameInput');
            const heightInput = getByTestId('heightInput');
            const weightInput = getByTestId('weightInput');
            const newsletterSwitch = getByTestId('newsletterSwitch');
            const submitButton = getByTestId('submitButton');

            fireEvent.changeText(nameInput, 'Valid Name');
            fireEvent.changeText(heightInput, '180');
            fireEvent.changeText(weightInput, '75');

            fireEvent(newsletterSwitch, 'valueChange', true);

            fireEvent.press(submitButton);

            await waitFor(() => {
                expect(saveDetailsToDB).toHaveBeenCalledWith('12345', {
                    name: 'Valid Name',
                    height: '180',
                    weight: '75',
                    newsletter: true,
                    appliedForPT: false,
                });
            });
        });

        it('renders CustomAlert and message for valid input correctly', async () => {
            const navigateMock = jest.fn();
            const { getByTestId, getByPlaceholderText } = render(
                <UserDetailsForm navigation={{ navigate: navigateMock }} />
            );

            const nameInput = getByTestId('nameInput');
            const heightInput = getByTestId('heightInput');
            const weightInput = getByTestId('weightInput');
            const newsletterSwitch = getByTestId('newsletterSwitch');
            const submitButton = getByTestId('submitButton');

            fireEvent.changeText(nameInput, 'Valid Name');
            fireEvent.changeText(heightInput, '180');
            fireEvent.changeText(weightInput, '75');

            fireEvent(newsletterSwitch, 'valueChange', true);

            fireEvent.press(submitButton);

            await waitFor(() => {
                expect(saveDetailsToDB).toHaveBeenCalledWith('12345', {
                    name: 'Valid Name',
                    height: '180',
                    weight: '75',
                    newsletter: true,
                    appliedForPT: false,
                });
                const alert = getByTestId('alert');
                const alertLabel = getByTestId('alertLabel');
                const alertButton = getByTestId('alertButton');
                const alertButtonLabel = getByTestId('alertButtonLabel');

                expect(alert).toBeTruthy();
                expect(alertLabel).toBeTruthy();
                expect(alertLabel.props.children).toBe('User details saved successfully');
                expect(alertButton).toBeTruthy();
                expect(alertButtonLabel).toBeTruthy();
                expect(alertButtonLabel.props.children).toBe('OK');

                fireEvent.press(alertButton);

                expect(navigateMock).toHaveBeenCalledWith('MainTab');
            });
        });

        it('renders CustomAlert and message for error correctly', async () => {
            const errorMessage = 'Error saving user details';
            saveDetailsToDB.mockRejectedValue(new Error(errorMessage));
            
            const navigateMock = jest.fn();
            const { getByTestId, getByPlaceholderText } = render(
                <UserDetailsForm navigation={{ navigate: navigateMock }} />
            );

            const nameInput = getByTestId('nameInput');
            const heightInput = getByTestId('heightInput');
            const weightInput = getByTestId('weightInput');
            const newsletterSwitch = getByTestId('newsletterSwitch');
            const submitButton = getByTestId('submitButton');

            fireEvent.changeText(nameInput, 'Valid Name');
            fireEvent.changeText(heightInput, '180');
            fireEvent.changeText(weightInput, '75');

            fireEvent(newsletterSwitch, 'valueChange', true);

            fireEvent.press(submitButton);

            await waitFor(() => {
                const alert = getByTestId('alert');
                const alertLabel = getByTestId('alertLabel');
                const alertButton = getByTestId('alertButton');
                const alertButtonLabel = getByTestId('alertButtonLabel');

                expect(alert).toBeTruthy();
                expect(alertLabel).toBeTruthy();
                expect(alertLabel.props.children).toBe(errorMessage);
                expect(alertButton).toBeTruthy();
                expect(alertButtonLabel).toBeTruthy();
                expect(alertButtonLabel.props.children).toBe('OK');

                fireEvent.press(alertButton);

                expect(navigateMock).not.toHaveBeenCalled();
            });
        });
});