
/**
 * File: AnimatedButtonStyles.js
 * Description: This is the AnimatedButtonStyles.js File, Purpose is to create the styling for the button animation.
 * Author: Ollie
 */

import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    container: {
        alignSelf: 'center',
        justifyContent: 'center',
        alignItems: 'center',
        width: '80%',
    },
    button: {
        borderRadius: 25,
        borderWidth: 1,
        paddingVertical: 10,
        paddingHorizontal: 20,
        justifyContent: 'center',
        alignItems: 'center',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    buttonText: {
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default styles;
