/**
 * File: LoginScreenStyles.js
 * Description: This is the LoginScreenStyles.js File, Purpose is to create the styling for the login screen.
 * Author: Craig, Maulish
 */

import { StyleSheet } from 'react-native';
import {
    raisinBlack,
    sandyBrown,
    lavenderBlush,
    celestialBlue,
    mintGreen,
    peach,
} from '../assests/colors'; // Adjust the import path if necessary

const styles = StyleSheet.create({
    // LoginScreen styles
    container: {
        flexGrow: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: lavenderBlush,
        paddingVertical: 20,
    },
    innerContainer: {
        marginTop: 200,
        width: '80%',
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: raisinBlack,
        textAlign: 'center',
        marginBottom: 20,
        textTransform: 'uppercase',
    },
    separator: {
        width: '100%',
        height: 1,
        backgroundColor: raisinBlack,
        marginBottom: 20,
    },
    input: {
        height: 40,
        width: '100%',
        borderColor: peach,
        borderWidth: 1,
        borderRadius: 5,
        marginBottom: 10,
        paddingHorizontal: 10,
        backgroundColor: mintGreen,
        color: raisinBlack,
    },
    inputError: {
        borderColor: 'red',
    },
    error: {
        color: 'red',
        marginBottom: 10,
        alignSelf: 'flex-start',
    },
    buttonContainer: {
        marginTop: 30,
        alignSelf: 'center',
        justifyContent: 'center',
        alignItems: 'center',
        width: '80%', // Set a consistent width for all buttons
    },
    signupText: {
        paddingTop: 100,
        marginTop: 20,
        fontSize: 16,
        color: 'gray',
    },
    
    // Button styles
    button: {
        backgroundColor: sandyBrown,
        borderRadius: 25,
        borderColor: raisinBlack,
        borderWidth: 1,
        paddingVertical: 10,
        paddingHorizontal: 20,
        width: '100%', // Ensure consistent button width
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: raisinBlack,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        position: 'relative',
        overflow: 'hidden',
    },
    buttonText: {
        color: lavenderBlush, // Use your color scheme
        fontSize: 18,
        fontWeight: 'bold',
    },
    ripple: {
        position: 'absolute',
        borderRadius: 50,
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
    },
});

export default styles;
