/**
 * File: PastWorkoutsStyles.js
 * Description: This is the PastWorkoutsStyles.js File, Purpose is to create the styling for the past workouts screen. 
 * Author: Craig
 */
import { StyleSheet } from "react-native";
import { lavenderBlush, mintGreen, raisinBlack, peach } from "../assests/colors";

const styles = StyleSheet.create({
    container: {
        height: '100%',
        backgroundColor: lavenderBlush,
        alignItems: 'center',
    },
    scrollContainer: {
        flexGrow: 1,
        width: '90%',
        paddingHorizontal: 10,
        paddingBottom: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: raisinBlack,
        textAlign: 'center',
        marginBottom: 20,
        textTransform: 'uppercase',
    },
    card: {
        backgroundColor: mintGreen,
        borderRadius: 25,
        borderWidth: 1.5,
        borderColor: peach,
        padding: 15,
        marginBottom: 15,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    name: {
        color: raisinBlack,
        fontSize: 20,
        fontWeight: 'bold',
    },
    date: {
        color: raisinBlack,
        fontSize: 16,
        fontWeight: 'bold',
    },
    descriptionContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10,
    },
    description: {
        fontSize: 18,
        color: raisinBlack,
        marginBottom: 5,
        textAlign: 'center',
    },
});

export default styles;
