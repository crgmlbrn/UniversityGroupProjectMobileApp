/**
 * File: SignUpFormStyles.js
 * Description: This is the SignUpFormStyles.js File, Purpose is to create the styling for the sign up form. 
 * Author: Maulish, Oliver
 */

import { StyleSheet } from 'react-native';
import {
    raisinBlack,
    sandyBrown,
    lavenderBlush,
    mintGreen,
    peach,
    celestialBlue
} from '../assests/colors';

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: lavenderBlush,
        paddingVertical: 20,
    },
    innerContainer: {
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
        width: '80%',
    },
    button: {
        backgroundColor: sandyBrown,
        borderRadius: 25,
        borderWidth: 1,
        borderColor: raisinBlack,
        paddingVertical: 10,
        paddingHorizontal: 20,
        alignSelf: 'center',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: raisinBlack,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    buttonText: {
        color: lavenderBlush,
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default styles;
