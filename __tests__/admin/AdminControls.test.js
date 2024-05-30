//Created by Hal
//Test file for checking the functionlity of AdminControls.js
import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import AdminControls from '../../src/screens/admin/AdminControls';
import {logoutUser} from '../../src/services/FirebaseAuth';
import {
    fetchUserDetails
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

describe('AdminControls tests', ()=>{
    it('renders correctly with user details', async () => {
        const userDetails = {
          name: 'Test User',
          email: 'test@example.com',
          role: 'admin',
        };
        mockAuth();
        fetchUserDetails.mockResolvedValue(userDetails);
    
        const { getByTestId, getByText, queryByTestId } = render(<AdminControls navigation={{ navigate: jest.fn() }} />);
    
        await waitFor(() => {
          expect(getByTestId('adminTitle')).toBeTruthy();
          expect(getByTestId('userName').props.children).toBe('Test User');
          expect(getByTestId('userEmail').props.children).toBe('test@example.com');
          expect(getByTestId('userRole').props.children).toBe('admin');
    
          expect(getByTestId('userListButton')).toBeTruthy();
          expect(getByTestId('userListButtonLabel').props.children).toBe('View User List');
    
          expect(getByTestId('newAdminButton')).toBeTruthy();
          expect(getByTestId('newAdminButtonLabel').props.children).toBe('Add New Admin');
    
          expect(getByTestId('changePasswordButton')).toBeTruthy();
          expect(getByTestId('changePasswordButtonLabel').props.children).toBe('Change Password');
    
          expect(getByTestId('emailButton')).toBeTruthy();
          expect(getByTestId('emailButtonLabel').props.children).toBe('Send Emails');
    
          expect(getByTestId('logoutButton')).toBeTruthy();
          expect(getByTestId('logoutButtonLabel').props.children).toBe('Logout');
    
          expect(queryByTestId('alert')).toBeNull();
        });
      });
    
      it('renders correctly when user data is not available', async () => {
        mockAuth();
        fetchUserDetails.mockResolvedValue(null);
    
        const { getByTestId, getByText } = render(<AdminControls navigation={{ navigate: jest.fn() }} />);
    
        await waitFor(() => {
          expect(getByTestId('adminTitle')).toBeTruthy();
          expect(getByText('No user data available.')).toBeTruthy();
        });
      });

      it('handles logout', async () => {
        const userDetails = {
            name: 'Test User',
            email: 'test@example.com',
            role: 'admin',
        };
        mockAuth();        
        fetchUserDetails.mockResolvedValue(userDetails);
        logoutUser.mockResolvedValue();
        const navigateMock = jest.fn();
    
        const { getByTestId, getByText, queryByTestId } = render(
            <AdminControls navigation={{ navigate: navigateMock }} />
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
        email: 'test@example.com',
        role: 'admin',
        };
        mockAuth();        
        fetchUserDetails.mockResolvedValue(userDetails);
        logoutUser.mockRejectedValue(new Error());
        const navigateMock = jest.fn();
    
        const { getByTestId, getByText, queryByTestId, findByTestId } = render(
            <AdminControls navigation={{ navigate: navigateMock }} />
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

      it('navigates to ViewUserList from pressing userListButtonLabel', async () => {
        const userDetails = {
        name: 'Test User',
        email: 'test@example.com',
        role: 'admin',
        };
        mockAuth();        
        fetchUserDetails.mockResolvedValue(userDetails);
        const navigateMock = jest.fn();
    
        const { getByTestId, getByText, queryByTestId, findByTestId } = render(
            <AdminControls navigation={{ navigate: navigateMock }} />
        );

        await waitFor(() => {
            expect(fetchUserDetails).toHaveBeenCalledWith('12345');
          });

        
        await waitFor( () => {
            const userListButton = getByTestId('userListButton')
            fireEvent.press(userListButton);
            expect(navigateMock).toHaveBeenCalledWith('ViewUserList');
        })
        
      });

      it('navigates to SignUp from pressing newAdminButton', async () => {
        const userDetails = {
        name: 'Test User',
        email: 'test@example.com',
        role: 'admin',
        };
        mockAuth();        
        fetchUserDetails.mockResolvedValue(userDetails);
        const navigateMock = jest.fn();
    
        const { getByTestId, getByText, queryByTestId, findByTestId } = render(
            <AdminControls navigation={{ navigate: navigateMock }} />
        );

        await waitFor(() => {
            expect(fetchUserDetails).toHaveBeenCalledWith('12345');
          });

        
        await waitFor( () => {
            const newAdminButton = getByTestId('newAdminButton')
            fireEvent.press(newAdminButton);
            expect(navigateMock).toHaveBeenCalledWith('SignUp', {isAdminSignup: true});
        })
        
      });

      it('navigates to ChangePassword from pressing changePasswordButton', async () => {
        const userDetails = {
        name: 'Test User',
        email: 'test@example.com',
        role: 'admin',
        };
        mockAuth();        
        fetchUserDetails.mockResolvedValue(userDetails);
        const navigateMock = jest.fn();
    
        const { getByTestId, getByText, queryByTestId, findByTestId } = render(
            <AdminControls navigation={{ navigate: navigateMock }} />
        );

        await waitFor(() => {
            expect(fetchUserDetails).toHaveBeenCalledWith('12345');
          });

        
        await waitFor( () => {
            const changePasswordButton = getByTestId('changePasswordButton')
            fireEvent.press(changePasswordButton);
            expect(navigateMock).toHaveBeenCalledWith('ChangePassword');
        })
        
      });

      it('navigates to EmailForm from pressing emailButton', async () => {
        const userDetails = {
        name: 'Test User',
        email: 'test@example.com',
        role: 'admin',
        };
        mockAuth();        
        fetchUserDetails.mockResolvedValue(userDetails);
        const navigateMock = jest.fn();
    
        const { getByTestId, getByText, queryByTestId, findByTestId } = render(
            <AdminControls navigation={{ navigate: navigateMock }} />
        );

        await waitFor(() => {
            expect(fetchUserDetails).toHaveBeenCalledWith('12345');
          });

        
        await waitFor( () => {
            const emailButton = getByTestId('emailButton')
            fireEvent.press(emailButton);
            expect(navigateMock).toHaveBeenCalledWith('EmailForm');
        })
        
      });
});