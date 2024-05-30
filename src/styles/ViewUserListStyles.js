/**
 * File: ViewUserListStyles.js
 * Description: This is the ViewUserListStyles.js File, Purpose is to create the styling for the View 
 * User List. 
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
        padding: 20,
        backgroundColor: lavenderBlush,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    searchBar: {
        marginBottom: 20,
        width: '100%',
    },
    buttonContainer: {
        marginTop: 20,
        alignItems: 'center',
    },
    button: {
        backgroundColor: sandyBrown,
        paddingVertical: 10,
        paddingHorizontal: 20,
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
