/**
 * File: EmailFormStyles.js
 * Description: This is the EmailFormStyles.js File, Purpose is to create the styling for the email form.
 * account screen. 
 * Author: Ollie
 */


import { StyleSheet } from "react-native";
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
    label:{
        color:'black',
    },
    input: {
        height: 40,
        width: '80%',
        borderColor: sandyBrown,
        borderWidth: 1,
        borderRadius: 25,
        marginBottom: 20,
        paddingHorizontal: 10,
        backgroundColor: 'white',
        color: raisinBlack,
    },
    textArea: {
        width: '80%',
        minHeight: 100,
        borderColor: sandyBrown,
        borderWidth: 1,
        borderRadius: 25,
        marginBottom: 20,
        paddingHorizontal: 10,
        paddingVertical: 10,
        backgroundColor: 'white',
        color: raisinBlack,
    },
    inputError: {
        borderColor: 'red',
    },
    error: {
        color: 'red',
        marginBottom: 10,
    },
    button: {
        backgroundColor: sandyBrown,
        borderRadius: 25,
        borderColor: raisinBlack,
        borderWidth: 1,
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
