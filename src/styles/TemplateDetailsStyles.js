/**
 * File: TemplateDetailsStyles.js
 * Description: This is the TemplateDetailsStyles.js File, Purpose is to create the styling for the Template Details.
 * Author: Ollie, Maulish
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
        padding: 16,
        alignItems: 'center',
        backgroundColor: lavenderBlush
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 16,
        color: raisinBlack
    },
    description: {
        fontSize: 16,
        marginBottom: 16,
        textAlign: 'center',
        color: raisinBlack
    },
    button: {
        backgroundColor: sandyBrown,
        paddingVertical: 12,
        paddingHorizontal: 25,
        borderRadius: 25,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: raisinBlack
    },
    buttonText: {
        color: lavenderBlush,
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default styles;
