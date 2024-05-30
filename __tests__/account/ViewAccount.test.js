//Created by Hal
//Test file for checking the functionlity of ViewAccount.js
import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import ViewAccount from '../../src/screens/account/ViewAccount';
import {logoutUser} from '../../src/services/FirebaseAuth';
import {
    fetchUserDetails,
    updateNewsletterPreference,
  } from '../../src/services/FirebaseDB';
import { NavigationContainer } from '@react-navigation/native';
import auth from '@react-native-firebase/auth';

jest.mock('../../src/services/FirebaseAuth', () => ({
    logoutUser: jest.fn(),
}));

jest.mock('../../src/services/FirebaseDB', () => ({
    fetchUserDetails: jest.fn(),
    updateNewsletterPreference: jest.fn(),
}));

jest.mock('@react-native-firebase/auth', () => ({
    __esModule: true,
    default: jest.fn(),
  }));
  
  const mockAuth = (currentUser = { uid: '12345', email: 'test@example.com' }) => {
    auth.mockImplementation(() => ({
      currentUser,
    }));
  };

describe('ViewAccount tests', ()=>{
    it('renders correctly with user details passed in', async () => {
        const userDetails = {
          name: 'Test User',
          height: 170,
          weight: 70,
          newsletter: true,
          role: 'user',
          appliedForPT: false,
        };
        mockAuth();        
        fetchUserDetails.mockResolvedValue(userDetails);
    
        const { getByTestId, getByText, queryByTestId } = render(
          <NavigationContainer>
            <ViewAccount navigation={{ navigate: jest.fn() }} />
          </NavigationContainer>
        );
    
        await waitFor(() => {
          expect(fetchUserDetails).toHaveBeenCalledWith('12345');
        });
    
        await waitFor(() => {
          expect(getByTestId('emailLabel')).toBeTruthy();
          expect(getByTestId('userEmail').props.children).toBe('test@example.com');
          expect(getByTestId('nameLabel')).toBeTruthy();
          expect(getByTestId('userName').props.children).toBe('Test User');

          expect(getByTestId('heightLabel')).toBeTruthy();
          expect(getByTestId('userHeight').props.children).toStrictEqual([170, 'cm']);

          expect(getByTestId('weightLabel')).toBeTruthy();
          expect(getByTestId('userWeight').props.children).toStrictEqual([70, 'kg']);

          expect(getByTestId('newsletterLabel')).toBeTruthy();
          expect(getByTestId('newsletterSwitch').props.value).toBe(true);

          expect(getByTestId('userDetailsButton')).toBeTruthy();
          expect(getByTestId('userDetailsButtonLabel').props.children).toBe('Change your details');

          expect(getByTestId('passwordButton')).toBeTruthy();
          expect(getByTestId('passwordButtonLabel').props.children).toBe('Change Password');

          expect(getByTestId('ptButton')).toBeTruthy();
          expect(getByTestId('ptButtonLabel').props.children).toBe('Apply to become Personal Trainer');

          expect(getByTestId('logoutButton')).toBeTruthy();
          expect(getByTestId('logoutButtonLabel').props.children).toBe('Logout');

          expect(queryByTestId('alert')).toBeNull();
          expect(queryByTestId('ptStatus')).toBeNull();
        });
      });
        it('renders correctly with user details passed in (applied for PT)', async () => {
            const userDetails = {
              name: 'Test User',
              height: 170,
              weight: 70,
              newsletter: true,
              role: 'user',
              appliedForPT: true,
            };
            mockAuth();        
            fetchUserDetails.mockResolvedValue(userDetails);
        
            const { getByTestId, getByText, queryByTestId } = render(
              <NavigationContainer>
                <ViewAccount navigation={{ navigate: jest.fn() }} />
              </NavigationContainer>
            );
        
            await waitFor(() => {
              expect(fetchUserDetails).toHaveBeenCalledWith('12345');
            });
        
            await waitFor(() => {
              expect(getByTestId('emailLabel')).toBeTruthy();
              expect(getByTestId('userEmail').props.children).toBe('test@example.com');
        
              expect(getByTestId('nameLabel')).toBeTruthy();
              expect(getByTestId('userName').props.children).toBe('Test User');
        
              expect(getByTestId('heightLabel')).toBeTruthy();
              expect(getByTestId('userHeight').props.children).toStrictEqual([170, 'cm']);
        
              expect(getByTestId('weightLabel')).toBeTruthy();
              expect(getByTestId('userWeight').props.children).toStrictEqual([70, 'kg']);
        
              expect(getByTestId('newsletterLabel')).toBeTruthy();
              expect(getByTestId('newsletterSwitch').props.value).toBe(true);
        
              expect(getByTestId('userDetailsButton')).toBeTruthy();
              expect(getByTestId('userDetailsButtonLabel').props.children).toBe('Change your details');
        
              expect(getByTestId('passwordButton')).toBeTruthy();
              expect(getByTestId('passwordButtonLabel').props.children).toBe('Change Password');

              expect(getByTestId('ptStatus').props.children).toBe('Your application to become a personal trainer is under review.');
        
              expect(getByTestId('logoutButton')).toBeTruthy();
              expect(getByTestId('logoutButtonLabel').props.children).toBe('Logout');
        
              expect(queryByTestId('alert')).toBeNull();
              expect(queryByTestId('ptButton')).toBeNull();
            });
          });

      it('handles logout', async () => {
        const userDetails = {
          name: 'Test User',
          height: 170,
          weight: 70,
          newsletter: true,
          role: 'user',
          appliedForPT: false,
        };
        mockAuth();        
        fetchUserDetails.mockResolvedValue(userDetails);
        logoutUser.mockResolvedValue();
        const navigateMock = jest.fn();
    
        const { getByTestId, getByText, queryByTestId } = render(
          <NavigationContainer>
            <ViewAccount navigation={{ navigate: navigateMock }} />
          </NavigationContainer>
        );

        await waitFor(() => {
            expect(fetchUserDetails).toHaveBeenCalledWith('12345');
          });

        
        await waitFor(() => {
            const logoutButton = getByTestId('logoutButton')
            fireEvent.press(logoutButton);
            expect(navigateMock).toHaveBeenCalledWith('Login');
        })
        
      });

      it('handles logout error', async () => {
        const userDetails = {
          name: 'Test User',
          height: 170,
          weight: 70,
          newsletter: true,
          role: 'user',
          appliedForPT: false,
        };
        mockAuth();        
        fetchUserDetails.mockResolvedValue(userDetails);
        logoutUser.mockRejectedValue(new Error());
        const navigateMock = jest.fn();
    
        const { getByTestId, getByText, queryByTestId, findByTestId } = render(
          <NavigationContainer>
            <ViewAccount navigation={{ navigate: navigateMock }} />
          </NavigationContainer>
        );

        await waitFor(() => {
            expect(fetchUserDetails).toHaveBeenCalledWith('12345');
          });

        
        await waitFor( async() => {
            const logoutButton = getByTestId('logoutButton')
            fireEvent.press(logoutButton);
            expect(navigateMock).not.toHaveBeenCalled();

            const alert =  await findByTestId('alert');
            const alertLabel = getByTestId('alertLabel');
            const alertButton = getByTestId('alertButton');
            const alertButtonLabel = getByTestId('alertButtonLabel');
    
            expect(alert).toBeTruthy();
            expect(alertLabel).toBeTruthy();
            expect(alertLabel.props.children).toBe('Failed to log out');
            expect(alertButton).toBeTruthy();
            expect(alertButtonLabel).toBeTruthy();
            expect(alertButtonLabel.props.children).toBe('OK');
        })
        
      });

      it('handles newsletter change', async () => {
        const userDetails = {
          name: 'Test User',
          height: 170,
          weight: 70,
          newsletter: true,
          role: 'user',
          appliedForPT: false,
        };
        mockAuth();        
        fetchUserDetails.mockResolvedValue(userDetails);
        const navigateMock = jest.fn();
    
        const { getByTestId, getByText, queryByTestId, findByTestId } = render(
          <NavigationContainer>
            <ViewAccount navigation={{ navigate: navigateMock }} />
          </NavigationContainer>
        );

        await waitFor(() => {
            expect(fetchUserDetails).toHaveBeenCalledWith('12345');
          });

        
        await waitFor( async() => {
            const newsletterSwitch = getByTestId('newsletterSwitch')
            fireEvent(newsletterSwitch, 'valueChange', false);
            expect(updateNewsletterPreference).toHaveBeenCalledWith('12345', false);
        });
        
      });
    });