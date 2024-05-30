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

});