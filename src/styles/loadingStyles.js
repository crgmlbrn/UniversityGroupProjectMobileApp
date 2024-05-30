/**
 * File: loadingStyles.js
 * Description: This is the loadingStyles.js File, Purpose is to create the styling for the loading screen.
 * Author: Craig
 */

import { StyleSheet } from 'react-native';
import { lavenderBlush } from '../assests/colors.js';

export const loadingStyles = StyleSheet.create({
    loadingPage: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: lavenderBlush,
    },
});
