/**
 * File: TrackingStyles.js
 * Description: This is the TrackingStyles.js File, Purpose is to create the styling for the User Tracking. 
 * Author: Craig
 */

import { StyleSheet } from "react-native";
import {
    raisinBlack,
    steelBlue,
    celestialBlue,
    iceBlue,
    mintGreen,
    lavenderBlush,
    sandyBrown,
    peach
} from '../assests/colors.js';

export const styles = StyleSheet.create({
    //styling for exercise components
    name: {
        backgroundColor: celestialBlue,
        paddingHorizontal: 10,
        paddingVertical: 10,
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    number: {
        width: 20,
        paddingVertical: 14,
        color: raisinBlack,
        fontSize: 14,
        fontWeight: 'bold',
        textAlign: 'center'
    },
    itemName: {
        width: 150,
        color: raisinBlack,
        fontSize: 14,
        fontWeight: 'bold'
    },
    error: {
        color: 'red',
        marginBottom: 10,
        alignSelf: 'flex-start',
    },
    minus: {
        width: 20,
        height: 20,
        borderRadius: 10,
        borderColor: raisinBlack,
        borderWidth: 1,
        backgroundColor: sandyBrown,
        color: lavenderBlush,
        fontSize: 14,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    body: {
        flexDirection: 'column',
        padding: 10
    },
    bodyRow: {
        height: 40,
        flexDirection: 'row',
        justifyContent: 'space-evenly'
    },
    input: {
        //width: 90,
        color: raisinBlack,
        fontSize: 14,
        fontWeight: 'slightly-light',
        textAlign: 'center'
    },
    setButton: {
        position: 'absolute',
        left: 10,
        top: 10,
        width: 20,
        height: 20,
        borderRadius: 25,
        backgroundColor: sandyBrown,
        borderColor: raisinBlack,
        justifyContent: 'center',
        alignContent: 'center',
        borderWidth: 1,
        zIndex: 1000
    },
    buttonLabel: {
        color: lavenderBlush,
        fontSize: 14,
        fontWeight: 'bold',
        textAlign: 'center'
    },
    spacer: {
        marginBottom: 101
    },
    items: {
        flexDirection: 'column',
        justifyContent: 'space-between',
        paddingVertical: 10,
        marginBottom: 110
    },
    container: {
        height: '100%',
        backgroundColor: lavenderBlush
    },
    Wrapper: {
        paddingHorizontal: 20
    },
    sectionTitle: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        backgroundColor: lavenderBlush,
        paddingVertical: 10
    },
    workoutTitle: {
        backgroundColor: mintGreen,
        paddingHorizontal: 15,
        width: '60%',
        borderColor: peach,
        borderWidth: 1,
        borderRadius: 5,
        color: raisinBlack,
        fontSize: 18,
        fontWeight: 'bold'
    },
    workoutLocation: {
        backgroundColor: mintGreen,
        paddingHorizontal: 15,
        width: '35%',
        borderColor: peach,
        borderWidth: 1,
        borderRadius: 5,
        color: raisinBlack,
        fontSize: 14,
        fontWeight: 'slightly-light'
    },
    workoutDescription: {
        backgroundColor: mintGreen,
        paddingHorizontal: 15,
        width: '100%',
        borderColor: peach,
        borderWidth: 1,
        borderRadius: 5,
        color: raisinBlack,
        fontSize: 14,
        fontWeight: 'slightly-light'
    },
    addExerciseWrapper: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        backgroundColor: lavenderBlush,
        paddingVertical: 10
    },
    addButton: {
        width: 180, // Adjusted width
        height: 50, // Adjusted height
        backgroundColor: sandyBrown,
        borderColor: raisinBlack,
        borderWidth: 1,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center'
    },
    type: {
        color: lavenderBlush,
        fontSize: 16,
        fontWeight: 'bold'
    },
    SaveWrapper: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        backgroundColor: lavenderBlush,
        paddingVertical: 10
    },
    SaveButton: {
        width: 180, // Adjusted width to match addButton
        height: 50, // Adjusted height to match addButton
        backgroundColor: sandyBrown,
        borderColor: raisinBlack,
        borderWidth: 1,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
    },
    exerciseCard: {
        borderRadius: 10,
        borderColor: raisinBlack,
        borderWidth: 1,
        backgroundColor: mintGreen
    },
    bottomView: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
    },
    message: {
        textAlign: 'center',
        color: raisinBlack,
    }
});
