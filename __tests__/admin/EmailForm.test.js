//Created by Hal
//Test file for checking the functionlity of EmailForm.js
import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import EmailForm from '../../src/screens/admin/EmailForm';
import sendEmail from '../../services/SendEmail';
import {fetchUsers} from '../../src/services/FirebaseAdmin';
import { NavigationContainer } from '@react-navigation/native';

jest.mock('../../src/services/FirebaseAdmin', () => ({
    fetchUsers: jest.fn(),
}));

jest.mock('../../src/services/SendEmail', () => ({
    sendEmail: jest.fn(),
}));

describe('EmailForm tests', ()=>{

});