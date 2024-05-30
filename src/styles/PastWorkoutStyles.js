/**
 * File: PastWorkoutStyles.js
 * Description: This is the PastWorkoutStyles.js File, Purpose is to create the styling for the past workout screen. 
 * Author: Ollie
 */
import { StyleSheet } from "react-native";
import { raisinBlack, celestialBlue, mintGreen, lavenderBlush, peach } from '../assests/colors.js';

export const styles = StyleSheet.create({
    container: {
        height: '100%',
        backgroundColor: lavenderBlush,
    },
    Wrapper: {
        paddingHorizontal: 20,
    },
    sectionTitle: {
        width: '100%',
        flexDirection: 'column',
        justifyContent: 'space-around',
        alignItems: 'center',
    },
    centeredHeader: {
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 20,
    },
    workoutName: {
        color: raisinBlack,
        fontSize: 24,
        fontWeight: 'bold',
    },
    workoutDescription: {
        color: raisinBlack,
        fontSize: 18,
        fontWeight: '400',
        textAlign: 'center',
    },
    workoutDetails: {
        color: raisinBlack,
        fontSize: 16,
        fontWeight: '400',
        textAlign: 'center',
    },
    items: {
        flexDirection: 'column',
        justifyContent: 'space-between',
        paddingVertical: 10,
    },
    name: {
        backgroundColor: celestialBlue,
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
        paddingHorizontal: 10,
        paddingVertical: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    number: {
        width: 20,
        color: raisinBlack,
        fontSize: 14,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    itemName: {
        width: 300,
        color: raisinBlack,
        fontSize: 14,
        fontWeight: 'bold',
    },
    body: {
        flexDirection: 'column',
        padding: 10,
    },
    bodyRow: {
        flexDirection: 'row',
        justifyContent: 'space-evenly',
    },
    exerciseText: {
        color: raisinBlack,
        fontSize: 14,
        fontWeight: '400',
        textAlign: 'center',
    },
    exerciseCard: {
        borderRadius: 10,
        borderColor: peach,
        borderWidth: 1,
        backgroundColor: mintGreen,
    },
});
