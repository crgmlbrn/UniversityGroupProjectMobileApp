//Created by Hal
//Test file for checking the functionlity of EmailForm.js
import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import EmailForm from '../../src/screens/admin/EmailForm';
import sendEmail from '../../src/services/SendEmail';
import {fetchUsers} from '../../src/services/FirebaseAdmin';
import { NavigationContainer } from '@react-navigation/native';

jest.mock('../../src/services/FirebaseAdmin', () => ({
    fetchUsers: jest.fn(),
}));

jest.mock('../../src/services/SendEmail', () => ({
    sendEmail: jest.fn(),
}));

describe('EmailForm tests', ()=>{
    it('renders correctly for sending emails', () => {
        const { getByTestId, getByPlaceholderText, queryByTestId } = render(
          <EmailForm navigation={{ navigate: jest.fn() }} />
        );
      
        const emailTitle = getByTestId('emailTitle');
        const subjectTitle = getByTestId('subjectTitle');
        const subjectInput = getByTestId('subjectInput');
        const messageTitle = getByTestId('messageTitle');
        const messageInput = getByTestId('messageInput');
        const submitButton = getByTestId('submitButton');
        const submitButtonLabel = getByTestId('submitButtonLabel');
      
        expect(emailTitle).toBeTruthy();
        expect(emailTitle.props.children).toBe('SEND EMAIL');
        expect(subjectTitle).toBeTruthy();
        expect(subjectTitle.props.children).toBe('Subject:');
        expect(subjectInput).toBeTruthy();
        expect(subjectInput.props.placeholder).toBe('Enter subject');
        expect(messageTitle).toBeTruthy();
        expect(messageTitle.props.children).toBe('Message:');
        expect(messageInput).toBeTruthy();
        expect(messageInput.props.placeholder).toBe('Enter message');
        expect(submitButton).toBeTruthy();
        expect(submitButtonLabel).toBeTruthy();
        expect(submitButtonLabel.props.children).toBe('Send Email to All Users');
      
        expect(queryByTestId('alert')).toBeNull();
        expect(queryByTestId('subjectError')).toBeNull();
        expect(queryByTestId('messageError')).toBeNull();
      
        expect(getByPlaceholderText('Enter subject')).toBeTruthy();
        expect(getByPlaceholderText('Enter message')).toBeTruthy();
      });

      const validationCases = [
        { field: 'subject', value: '', expectedError: 'Subject cannot be empty' },
        { field: 'subject', value: 'testSubject', expectedError: null },

        { field: 'message', value: '', expectedError: 'Message cannot be empty' },
        { field: 'message', value: 'testMessage', expectedError: null },
    ];

    test.each(validationCases)(
        'validates $field field with value "$value"',
        async ({ field, value, expectedError }) => {
            const { getByPlaceholderText, getByTestId, queryByTestId } = render(<EmailForm navigation={{ navigate: jest.fn() }} />);
            const input = getByTestId(`${field}Input`);
            const loginButton = getByTestId('submitButton');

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
});