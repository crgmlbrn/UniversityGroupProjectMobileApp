//Created by Hal
//Test file for checking the functionlity of PTDetailsForm.js
import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import TrainerDetailsForm from '../../src/screens/account/PTDetailsForm';
import {savePersonalTrainerDetails} from '../../src/services/FirebaseDB';

jest.mock('../../src/services/FirebaseDB', () => ({
    savePersonalTrainerDetails: jest.fn(),
}));

jest.mock('@react-native-firebase/auth', () => ({
    __esModule: true,
    default: jest.fn(() => ({
        currentUser: {
            uid: '12345',
        },
    })),
}));

describe('PTDetailsForm tests', ()=>{
    it('renders correctly', () => {
        const { getByTestId, getByPlaceholderText, queryByTestId } = render(
            <TrainerDetailsForm navigation={{ navigate: jest.fn() }} />
        );
    
        const ptTitle = getByTestId('ptTitle');
        expect(ptTitle).toBeTruthy();
        expect(ptTitle.props.children).toBe('Enter Details');
        
        expect(getByTestId('locationInput')).toBeTruthy();
        expect(getByTestId('specialtyInput')).toBeTruthy();
        expect(getByTestId('descriptionInput')).toBeTruthy();
        expect(getByPlaceholderText('Location (City)')).toBeTruthy();
        expect(getByPlaceholderText('Speciality')).toBeTruthy();
        expect(getByPlaceholderText('Description')).toBeTruthy();
        
        expect(getByTestId('submitButton')).toBeTruthy();
        const submitButtonLabel = getByTestId('submitButtonLabel');
        expect(submitButtonLabel).toBeTruthy();
        expect(submitButtonLabel.props.children).toBe('Submit');
        
        expect(queryByTestId('locationError')).toBeNull();
        expect(queryByTestId('specialtyError')).toBeNull();
        expect(queryByTestId('descriptionError')).toBeNull();
        expect(queryByTestId('alert')).toBeNull();
    });
});