/**
 * File: ChangePasswordStyles.js
 * Description: This is the ChangePasswordStyles.js File, Purpose is to create the styling for the change password screen. 
 * Author: Didrik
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
        borderRadius: 10,
        marginBottom: 10,
        paddingHorizontal: 10,
        backgroundColor: mintGreen,
        color: raisinBlack
    },
    inputError: {
        borderColor: 'red',
    },
    error: {
        color: 'red',
        marginBottom: 10,
        alignSelf: 'flex-start',
    },
    button: {
        backgroundColor: sandyBrown,
        borderColor: raisinBlack,
        borderWidth: 1,
        borderRadius: 10,
        paddingVertical: 10,
        paddingHorizontal: 20,
        marginTop: 30,
        alignSelf: 'center',
    },
    buttonText: {
        color: lavenderBlush,
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default styles;
