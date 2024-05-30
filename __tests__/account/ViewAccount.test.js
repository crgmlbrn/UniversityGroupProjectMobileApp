//Created by Hal
//Test file for checking the functionlity of ViewAccount.js
import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import ViewAccount from '../../src/screens/account/ViewAccount';
import {logoutUser} from '../../src/services/FirebaseAuth';
import {
    fetchUserDetails,
    updateNewsletterPreference,
  } from '../../services/FirebaseDB';
import auth from '@react-native-firebase/auth';

jest.mock('../../src/services/FirebaseAuth', () => ({
    savePersonalTrainerDetails: jest.fn(),
}));

jest.mock('../../src/services/FirebaseDB', () => ({
    fetchUserDetails: jest.fn(),
    updateNewsletterPreference: jest.fn(),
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

describe('ViewAccount tests', ()=>{

})