import { StyleSheet } from "react-native";
import { rhinestoneGrey, crackedPepper, marineBlue, seaSerpent, skyBlue, lycheeRed } from '../assests/colors.js';

export const styles = StyleSheet.create({
    //styling for exercise components
    name: {
        backgroundColor: seaSerpent,
        paddingHorizontal: 10,
        paddingVertical: 10,
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    number: {
        width: 20,
        paddingVertical: 14,
        color: crackedPepper,
        fontSize: 14,
        fontWeight: 'bold',
        textAlign: 'center'
    },
    itemName: {
        width: 150,
        color: crackedPepper,
        fontSize: 14,
        fontWeight: 'bold'
    },
    minus: {
        width: 20,
        height: 20,
        borderRadius: 10,
        backgroundColor: lycheeRed,
        color: rhinestoneGrey,
        fontSize: 14,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    body: {
        flexDirection: 'column',
        backgroundColor: skyBlue,
        padding: 10
    },
    bodyRow: {
        height: 40,
        flexDirection: 'row',
        justifyContent: 'space-evenly'
    },
    input: {
        width: 90,
        color: crackedPepper,
        fontSize: 14,
        fontWeight: 'slightly-light',
        textAlign: 'center'
    },
    setButton:{
        position: 'absolute',
        left: 10,
        top: 10,
        width: 20,
        height: 20,
        borderRadius: 10,
        backgroundColor: lycheeRed,
        zIndex: 1000
    },
    buttonLabel:{
        color: rhinestoneGrey,
        fontSize: 14,
        fontWeight: 'bold',
        textAlign: 'center'
    },
    items: {
        flexDirection: 'column',
        justifyContent: 'space-between',
        paddingVertical: 10
      },
    container: {
        height: '100%',
        backgroundColor: rhinestoneGrey
      },
    Wrapper: {
        paddingTop: 80,
        paddingHorizontal: 20
      },
    sectionTitle: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        backgroundColor: rhinestoneGrey,
        paddingVertical: 10
      },
    textInput: {
        width: 320,
        paddingHorizontal: 15,
        borderColor: crackedPepper,
        borderWidth: 1,
        borderRadius: 5,
        textAlignVertical: 'top',
        color: crackedPepper,
        fontSize: 14,
        fontWeight: 'bold'
    },
    workoutTitle:{
          backgroundColor: skyBlue,
          paddingHorizontal: 15,
          width: 200,
          borderColor: crackedPepper,
          borderWidth: 1,
          borderRadius: 5,
          color: crackedPepper,
          fontSize: 14,
          fontWeight: 'bold'
      },
    workoutLocation:{
        backgroundColor: skyBlue,
        paddingHorizontal: 15,
        width: 120,
        borderColor: crackedPepper,
        borderWidth: 1,
        borderRadius: 5,
        color: crackedPepper,
        fontSize: 14,
        fontWeight: 'slightly-light'
      },
    addExerciseWrapper: {
        position: 'absolute',
        bottom: 70,
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        backgroundColor: rhinestoneGrey,
        paddingVertical:10
    },
    addButton: {
        width: 80,
        height: 60,
        backgroundColor: lycheeRed,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center'
    },
    type: {
        color: rhinestoneGrey,
        fontSize: 14,
        fontWeight: 'bold'
    },
    SaveWrapper: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        backgroundColor: rhinestoneGrey,
        paddingVertical: 10
    },
    SaveButton: {
        width: 150,
        height: 60,
        backgroundColor: lycheeRed,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center'
    },
    error: {
        color: 'red',
        marginBottom: 10,
        alignSelf: 'flex-start',
      },
});