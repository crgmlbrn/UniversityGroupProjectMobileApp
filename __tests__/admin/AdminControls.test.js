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

});