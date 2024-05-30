//Created by Hal
//Test file for checking the functionlity of ChangeUserDetailsForm.js
import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import auth from '@react-native-firebase/auth';
import ChangeUserDetails from '../../src/screens/account/ChangeUserDetailsForm';
import {reauthenticateUser, updateUserDetails} from '../../src/services/FirebaseAuth';

jest.mock('../../src/services/FirebaseAuth', () => ({
    reauthenticateUser: jest.fn(),
    updateUserDetails: jest.fn(),
}));

jest.mock('@react-native-firebase/auth', () => ({
    __esModule: true,
    default: jest.fn(() => ({
        currentUser: {
            uid: '12345',
        },
    })),
}));

describe('ChangeUserDetailsForm tests', ()=>{

});