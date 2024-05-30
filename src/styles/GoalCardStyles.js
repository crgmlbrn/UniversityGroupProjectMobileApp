/**
 * File: GoalCardStyles.js
 * Description: This is the GoalCardStyles.js File, Purpose is to create the styling for the goal cards. 
 * Author: Ollie
 */


import { StyleSheet } from 'react-native';
import {
    raisinBlack,
    celestialBlue,
    lavenderBlush,
    sandyBrown,
    mintGreen,
} from '../assests/colors';

const GoalCardStyles = StyleSheet.create({
    card: {
        backgroundColor: mintGreen,
        borderRadius: 25,
        borderWidth: 1.5,
        borderColor: raisinBlack,
        padding: 15,
        marginBottom: 15,
        elevation: 5, // for Android
        shadowColor: raisinBlack, // for iOS
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        width: '90%', // Made the card wider
        alignSelf: 'center', // Center the card horizontally
    },
    cardTitle: { // Title for the goal card
        fontSize: 18,
        fontWeight: 'bold',
        color: raisinBlack,
    },
    cardSubtitle: { // Subtitle for the goal card
        fontSize: 16,
        fontWeight: 'bold',
        color: raisinBlack,
        textAlign: 'right',
        textAlignVertical: 'bottom',
    },
    divider: {
        backgroundColor: lavenderBlush,
        marginVertical: 10,
    },
    pbar: {
        width: '200%',
        height: 20,
    },
    detail: {
        fontSize: 14,
        color: raisinBlack,
        marginBottom: 0,
    },
});

export default GoalCardStyles;
