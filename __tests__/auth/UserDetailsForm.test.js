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
      
      it('validates height field without input', async () => {
        const { getByTestId} = render(<UserDetailsForm navigation={{ navigate: jest.fn() }} />);
        
        const heightInput = getByTestId('heightInput');
        const submitButton = getByTestId('submitButton');

        fireEvent.changeText(heightInput, '');
        fireEvent.press(submitButton);

        await waitFor(() => {
            const heightError = getByTestId('heightError');
            expect(heightError).toBeTruthy();
            expect(heightError.props.children).toBe('Height is required');
          });
      });

      it('validates height field with invalid input (large negative number)', async () => {
        const { getByTestId} = render(<UserDetailsForm navigation={{ navigate: jest.fn() }} />);
        
        const heightInput = getByTestId('heightInput');
        const submitButton = getByTestId('submitButton');

        fireEvent.changeText(heightInput, '-1000');
        fireEvent.press(submitButton);

        await waitFor(() => {
            const heightError = getByTestId('heightError');
            expect(heightError).toBeTruthy();
            expect(heightError.props.children).toBe('Height should be a positive number');
          });
      });

      it('validates height field with invalid input (small negative number)', async () => {
        const { getByTestId} = render(<UserDetailsForm navigation={{ navigate: jest.fn() }} />);
        
        const heightInput = getByTestId('heightInput');
        const submitButton = getByTestId('submitButton');

        fireEvent.changeText(heightInput, '-1');
        fireEvent.press(submitButton);

        await waitFor(() => {
            const heightError = getByTestId('heightError');
            expect(heightError).toBeTruthy();
            expect(heightError.props.children).toBe('Height should be a positive number');
          });
      });

      it('validates height field with invalid input (zero)', async () => {
        const { getByTestId} = render(<UserDetailsForm navigation={{ navigate: jest.fn() }} />);
        
        const heightInput = getByTestId('heightInput');
        const submitButton = getByTestId('submitButton');

        fireEvent.changeText(heightInput, '0');
        fireEvent.press(submitButton);

        await waitFor(() => {
            const heightError = getByTestId('heightError');
            expect(heightError).toBeTruthy();
            expect(heightError.props.children).toBe('Height should be a positive number');
          });
      });

      it('validates height field with invalid input (non-number)', async () => {
        const { getByTestId} = render(<UserDetailsForm navigation={{ navigate: jest.fn() }} />);
        
        const heightInput = getByTestId('heightInput');
        const submitButton = getByTestId('submitButton');

        fireEvent.changeText(heightInput, 'Invalid');
        fireEvent.press(submitButton);

        await waitFor(() => {
            const heightError = getByTestId('heightError');
            expect(heightError).toBeTruthy();
            expect(heightError.props.children).toBe('Height should be a positive number');
          });
      });

      it('validates height field with valid input (small number)', async () => {
        const { getByTestId, queryByTestId} = render(<UserDetailsForm navigation={{ navigate: jest.fn() }} />);
        
        const heightInput = getByTestId('heightInput');
        const submitButton = getByTestId('submitButton');

        fireEvent.changeText(heightInput, '0.1');
        fireEvent.press(submitButton);

        await waitFor(() => {
            expect(queryByTestId('heightError')).toBeNull();
          });
      });

      it('validates height field with valid input (large number)', async () => {
        const { getByTestId, queryByTestId} = render(<UserDetailsForm navigation={{ navigate: jest.fn() }} />);
        
        const heightInput = getByTestId('heightInput');
        const submitButton = getByTestId('submitButton');

        fireEvent.changeText(heightInput, '200');
        fireEvent.press(submitButton);

        await waitFor(() => {
            expect(queryByTestId('heightError')).toBeNull();
          });
      });

      it('validates weight field without input', async () => {
        const { getByTestId} = render(<UserDetailsForm navigation={{ navigate: jest.fn() }} />);
        
        const weightInput = getByTestId('weightInput');
        const submitButton = getByTestId('submitButton');

        fireEvent.changeText(weightInput, '');
        fireEvent.press(submitButton);

        await waitFor(() => {
            const weightError = getByTestId('weightError');
            expect(weightError).toBeTruthy();
            expect(weightError.props.children).toBe('Weight is required');
          });
      });

      it('validates weight field with invalid input (large negative number)', async () => {
        const { getByTestId} = render(<UserDetailsForm navigation={{ navigate: jest.fn() }} />);
        
        const weightInput = getByTestId('weightInput');
        const submitButton = getByTestId('submitButton');

        fireEvent.changeText(weightInput, '-1000');
        fireEvent.press(submitButton);

        await waitFor(() => {
            const weightError = getByTestId('weightError');
            expect(weightError).toBeTruthy();
            expect(weightError.props.children).toBe('Weight should be a positive number');
          });
      });

      it('validates weight field with invalid input (small negative number)', async () => {
        const { getByTestId} = render(<UserDetailsForm navigation={{ navigate: jest.fn() }} />);
        
        const weightInput = getByTestId('weightInput');
        const submitButton = getByTestId('submitButton');

        fireEvent.changeText(weightInput, '-1');
        fireEvent.press(submitButton);

        await waitFor(() => {
            const weightError = getByTestId('weightError');
            expect(weightError).toBeTruthy();
            expect(weightError.props.children).toBe('Weight should be a positive number');
          });
      });

      it('validates weight field with invalid input (zero)', async () => {
        const { getByTestId} = render(<UserDetailsForm navigation={{ navigate: jest.fn() }} />);
        
        const weightInput = getByTestId('weightInput');
        const submitButton = getByTestId('submitButton');

        fireEvent.changeText(weightInput, '0');
        fireEvent.press(submitButton);

        await waitFor(() => {
            const weightError = getByTestId('weightError');
            expect(weightError).toBeTruthy();
            expect(weightError.props.children).toBe('Weight should be a positive number');
          });
      });

      it('validates weight field with invalid input (non-number)', async () => {
        const { getByTestId} = render(<UserDetailsForm navigation={{ navigate: jest.fn() }} />);
        
        const weightInput = getByTestId('weightInput');
        const submitButton = getByTestId('submitButton');

        fireEvent.changeText(weightInput, 'Invalid');
        fireEvent.press(submitButton);

        await waitFor(() => {
            const weightError = getByTestId('weightError');
            expect(weightError).toBeTruthy();
            expect(weightError.props.children).toBe('Weight should be a positive number');
          });
      });

      it('validates weight field with valid input (small number)', async () => {
        const { getByTestId, queryByTestId} = render(<UserDetailsForm navigation={{ navigate: jest.fn() }} />);
        
        const weightInput = getByTestId('weightInput');
        const submitButton = getByTestId('submitButton');

        fireEvent.changeText(weightInput, '0.1');
        fireEvent.press(submitButton);

        await waitFor(() => {
            expect(queryByTestId('weightError')).toBeNull();
          });
      });

      it('validates weight field with valid input (large number)', async () => {
        const { getByTestId, queryByTestId} = render(<UserDetailsForm navigation={{ navigate: jest.fn() }} />);
        
        const weightInput = getByTestId('weightInput');
        const submitButton = getByTestId('submitButton');

        fireEvent.changeText(weightInput, '200');
        fireEvent.press(submitButton);

        await waitFor(() => {
            expect(queryByTestId('weightError')).toBeNull();
          });
      });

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