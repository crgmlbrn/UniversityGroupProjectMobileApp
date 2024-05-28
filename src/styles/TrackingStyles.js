import { StyleSheet } from "react-native";
import { raisinBlack,
    steelBlue,
    celestialBlue,
    iceBlue,
    mintGreen,
    lavenderBlush,
    sandyBrown,
    peach } from '../assests/colors.js';

export const styles = StyleSheet.create({
    //styling for exercise components
    name: {
        paddingHorizontal: 10,
        paddingVertical: 10,
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    number: {
        width: 20,
        paddingVertical: 14,
        color: raisinBlack,
        color: raisinBlack,
        fontSize: 14,
        fontWeight: 'bold',
        textAlign: 'center'
    },
    itemName: {
        width: 150,
        color: raisinBlack,
        color: raisinBlack,
        fontSize: 14,
        fontWeight: 'bold'
    },
    minus: {
        width: 20,
        height: 20,
        borderRadius: 10,
        backgroundColor: sandyBrown,
        color: lavenderBlush,
        fontSize: 14,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    body: {
        borderBottomLeftRadius: 10,
        borderBottomRightRadius: 10,
        flexDirection: 'column',
        backgroundColor: mintGreen,
        padding: 10
    },
    bodyRow: {
        height: 40,
        flexDirection: 'row',
        justifyContent: 'space-evenly'
    },
    input: {
        width: 90,
        color: raisinBlack,
        color: raisinBlack,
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
        backgroundColor: sandyBrown,
        zIndex: 1000
    },
    buttonLabel:{
        color: lavenderBlush,
        fontSize: 14,
        fontWeight: 'bold',
        textAlign: 'center'
    },
    spacer: {
        marginBottom: 51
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
    textInput: {
        width: 320,
        paddingHorizontal: 15,
        borderColor: raisinBlack,
        borderColor: raisinBlack,
        borderWidth: 1,
        borderRadius: 5,
        textAlignVertical: 'top',
        color: raisinBlack,
        color: raisinBlack,
        fontSize: 14,
        fontWeight: 'bold'
    },
    workoutTitle:{
          backgroundColor: mintGreen,
          paddingHorizontal: 15,
          width: 200,
          borderColor: peach,
          borderWidth: 1,
          borderRadius: 5,
          color: raisinBlack,
          color: raisinBlack,
          fontSize: 14,
          fontWeight: 'bold'
      },
    workoutLocation:{
        backgroundColor: mintGreen,
        paddingHorizontal: 15,
        width: 120,
        borderColor: peach,
        borderWidth: 1,
        borderRadius: 5,
        color: raisinBlack,
        color: raisinBlack,
        fontSize: 14,
        fontWeight: 'slightly-light'
      },
    addExerciseWrapper: {
        position: 'absolute',
        bottom: 50,
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        backgroundColor: lavenderBlush,
        paddingVertical:10
    },
    addButton: {
        width: 80,
        height: 40,
        backgroundColor: sandyBrown,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center'
    },
    type: {
        color: lavenderBlush,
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
        backgroundColor: lavenderBlush,
        paddingVertical: 10
    },
    SaveButton: {
        width: 150,
        height: 40,
        backgroundColor: sandyBrown,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center'
    },
    exerciseCard: {
        borderRadius: 10,
        borderColor: peach,
        borderWidth: 1,
        backgroundColor: celestialBlue
    }
});