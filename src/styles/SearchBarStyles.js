/**
 * File: SearchBarStyles.js
 * Description: This is the SearchBarStyles.js File, Purpose is to create the styling for the search bar. 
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
        width: '100%',
        padding: 10,
        backgroundColor: lavenderBlush,
        borderRadius: 25,
        marginBottom: 20,
    },
    input: {
        height: 40,
        borderColor: raisinBlack,
        borderWidth: 1,
        paddingLeft: 10,
        color: 'black',
        backgroundColor: '#fff',
        borderRadius: 25,
        marginBottom: 10,
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    button: {
        flex: 1,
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
        marginHorizontal: 5,
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonText: {
        color: lavenderBlush,
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center',
    },
});

export default styles;
