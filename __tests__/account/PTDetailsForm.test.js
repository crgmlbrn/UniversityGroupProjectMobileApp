//Created by Hal
//Test file for checking the functionlity of PTDetailsForm.js
import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import TrainerDetailsForm from '../../src/screens/account/PTDetailsForm';
import {savePersonalTrainerDetails} from '../../src/services/FirebaseDB';
import auth from '@react-native-firebase/auth';

jest.mock('../../src/services/FirebaseDB', () => ({
    savePersonalTrainerDetails: jest.fn(),
}));

jest.mock('@react-native-firebase/auth', () => ({
    __esModule: true,
    default: jest.fn(),
  }));
  
  const mockAuth = (currentUser = { uid: '12345' }) => {
    auth.mockImplementation(() => ({
      currentUser,
    }));
  };

describe('PTDetailsForm tests', ()=>{
    beforeEach(() => {
        mockAuth();
      });

    it('renders correctly', () => {
        const { getByTestId, getByPlaceholderText, queryByTestId } = render(
            <TrainerDetailsForm navigation={{ navigate: jest.fn() }} />
        );
    
        const ptTitle = getByTestId('ptTitle');
        expect(ptTitle).toBeTruthy();
        expect(ptTitle.props.children).toBe('Enter Details');
        
        expect(getByTestId('locationInput')).toBeTruthy();
        expect(getByTestId('specialityInput')).toBeTruthy();
        expect(getByTestId('descriptionInput')).toBeTruthy();
        expect(getByPlaceholderText('Location (City)')).toBeTruthy();
        expect(getByPlaceholderText('Speciality')).toBeTruthy();
        expect(getByPlaceholderText('Description')).toBeTruthy();
        
        expect(getByTestId('submitButton')).toBeTruthy();
        const submitButtonLabel = getByTestId('submitButtonLabel');
        expect(submitButtonLabel).toBeTruthy();
        expect(submitButtonLabel.props.children).toBe('Submit');
        
        expect(queryByTestId('locationError')).toBeNull();
        expect(queryByTestId('specialityError')).toBeNull();
        expect(queryByTestId('descriptionError')).toBeNull();
        expect(queryByTestId('alert')).toBeNull();
    });

    const validationCases = [
        { field: 'location', value: '', expectedError: 'Location is required' },
        { field: 'location', value: 'validLocation', expectedError: null },

        { field: 'speciality', value: '', expectedError: 'Speciality is required' },
        { field: 'speciality', value: 'validSpecialty', expectedError: null },
      
        { field: 'description', value: '', expectedError: 'Description is required' },
        { field: 'description', value: 'validDescription', expectedError: null },
        ];
        
        test.each(validationCases)(
        'validates $field field with value "$value"',
        async ({ field, value, expectedError }) => {
            const { getByTestId, queryByTestId } = render(
                <TrainerDetailsForm navigation={{ navigate: jest.fn() }} />);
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
        
        it('renders CustomAlert and message for valid input correctly', async () => {
            mockAuth();
            const savePersonalTrainerDetailsMock = jest.fn().mockResolvedValue(true); 
            const navigateMock = jest.fn();
            savePersonalTrainerDetails.mockImplementation(savePersonalTrainerDetailsMock);
        
            const { getByTestId, findByTestId } = render(
                <TrainerDetailsForm navigation={{ navigate: navigateMock }} />
            );
        
            const locationInput = getByTestId('locationInput');
            const specialityInput = getByTestId('specialityInput');
            const descriptionInput = getByTestId('descriptionInput');
            const submitButton = getByTestId('submitButton');
        
            fireEvent.changeText(locationInput, 'validLocation');
            fireEvent.changeText(specialityInput, 'validSpeciality');
            fireEvent.changeText(descriptionInput, 'validDescription');
        
            fireEvent.press(submitButton);
        
            await waitFor(async () => {
                const alert =  await findByTestId('alert');
                const alertLabel = getByTestId('alertLabel');
                const alertButton = getByTestId('alertButton');
                const alertButtonLabel = getByTestId('alertButtonLabel');
        
                expect(alert).toBeTruthy();
                expect(alertLabel).toBeTruthy();
                expect(alertLabel.props.children).toBe('Your details have been submitted for review. If approved, all your templates will be immediately published.');
                expect(alertButton).toBeTruthy();
                expect(alertButtonLabel).toBeTruthy();
                expect(alertButtonLabel.props.children).toBe('OK');
        
                fireEvent.press(alertButton);
        
                expect(navigateMock).toHaveBeenCalledWith('Breakdown');
            });
        
            expect(savePersonalTrainerDetailsMock).toHaveBeenCalledWith('12345', {
                location: 'validLocation',
                speciality: 'validSpeciality',
                description: 'validDescription',
                appliedForPT: true,
            });
        });

        it('renders CustomAlert and message for valid input with invalid user account', async () => {
            mockAuth(null);
            const savePersonalTrainerDetailsMock = jest.fn().mockResolvedValue(true); 
            const navigateMock = jest.fn();
            savePersonalTrainerDetails.mockImplementation(savePersonalTrainerDetailsMock);
        
            const { getByTestId, findByTestId } = render(
                <TrainerDetailsForm navigation={{ navigate: navigateMock }} />
            );
        
            const locationInput = getByTestId('locationInput');
            const specialityInput = getByTestId('specialityInput');
            const descriptionInput = getByTestId('descriptionInput');
            const submitButton = getByTestId('submitButton');
        
            fireEvent.changeText(locationInput, 'validLocation');
            fireEvent.changeText(specialityInput, 'validSpeciality');
            fireEvent.changeText(descriptionInput, 'validDescription');
        
            fireEvent.press(submitButton);
        
            await waitFor(async () => {
                const alert =  await findByTestId('alert');
                const alertLabel = getByTestId('alertLabel');
                const alertButton = getByTestId('alertButton');
                const alertButtonLabel = getByTestId('alertButtonLabel');
        
                expect(alert).toBeTruthy();
                expect(alertLabel).toBeTruthy();
                expect(alertLabel.props.children).toBe('There was a problem saving detail, please try again.');
                expect(alertButton).toBeTruthy();
                expect(alertButtonLabel).toBeTruthy();
                expect(alertButtonLabel.props.children).toBe('OK');
        
                fireEvent.press(alertButton);
        
                expect(navigateMock).toHaveBeenCalledWith('ViewAccount');
            });
        
            expect(savePersonalTrainerDetailsMock).not.toHaveBeenCalled();

        });
});