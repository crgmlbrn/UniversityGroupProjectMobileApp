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

    it('validates name field without input', async () => {
        const { getByTestId} = render(<UserDetailsForm navigation={{ navigate: jest.fn() }} />);
        
        const nameInput = getByTestId('nameInput');
        const submitButton = getByTestId('submitButton');

        fireEvent.changeText(nameInput, '');
        fireEvent.press(submitButton);

        await waitFor(() => {
            const nameError = getByTestId('nameError');
            expect(nameError).toBeTruthy();
            expect(nameError.props.children).toBe('Name is required');
          });
      });

      it('validates name field with invalid input (number)', async () => {
        const { getByTestId} = render(<UserDetailsForm navigation={{ navigate: jest.fn() }} />);
        
        const nameInput = getByTestId('nameInput');
        const submitButton = getByTestId('submitButton');

        fireEvent.changeText(nameInput, 'Invalid6');
        fireEvent.press(submitButton);

        await waitFor(() => {
            const nameError = getByTestId('nameError');
            expect(nameError).toBeTruthy();
            expect(nameError.props.children).toBe('Name should only contain letters');
          });
      });

      it('validates name field with invalid input (special char)', async () => {
        const { getByTestId} = render(<UserDetailsForm navigation={{ navigate: jest.fn() }} />);
        
        const nameInput = getByTestId('nameInput');
        const submitButton = getByTestId('submitButton');

        fireEvent.changeText(nameInput, 'Invalid&&');
        fireEvent.press(submitButton);

        await waitFor(() => {
            const nameError = getByTestId('nameError');
            expect(nameError).toBeTruthy();
            expect(nameError.props.children).toBe('Name should only contain letters');
          });
      });

      it('validates name field with valid input', async () => {
        const { getByTestId, queryByTestId} = render(<UserDetailsForm navigation={{ navigate: jest.fn() }} />);
        
        const nameInput = getByTestId('nameInput');
        const submitButton = getByTestId('submitButton');

        fireEvent.changeText(nameInput, 'Valid Name');
        fireEvent.press(submitButton);

        await waitFor(() => {
            expect(queryByTestId('nameError')).toBeNull();
          });
      });
      
      
});