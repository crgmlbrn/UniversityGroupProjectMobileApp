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
        backgroundColor: skyBlue,
        padding: 10
    },
    bodyRow: {
        flexDirection: 'row',
        justifyContent: 'space-evenly'
    },
    input: {
        width: 100,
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
        backgroundColor: lycheeRed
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
});