/**
 * File: AdminControlStyles.js
 * Description: This is the AdminControlStyles.js File, Purpose is to create the styling for the admin controls.
 * Author: Ollie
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
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        backgroundColor: lavenderBlush,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        color: raisinBlack,
    },
    infoContainer: {
        flexDirection: 'row',
        marginBottom: 10,
    },
    label: {
        fontWeight: 'bold',
        marginRight: 10,
        color: raisinBlack,
    },
    value: {
        color: 'gray',
    },
    buttonContainer: {
        marginTop: 20,
        alignItems: 'center',
    },
    button: {
        backgroundColor: sandyBrown,
        paddingVertical: 10,
        paddingHorizontal: 20,
        width: 200, // Set a fixed width for all buttons
        borderRadius: 25,
        borderColor: raisinBlack,
        borderWidth: 1,
        shadowColor: raisinBlack,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        marginVertical: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonText: {
        color: lavenderBlush,
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
    },
});

export default styles;
