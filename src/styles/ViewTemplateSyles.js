/**
 * File: ViewTemplateStyles.js
 * Description: This is the ViewTemplateStyles.js File, Purpose is to create the styling for the View 
 * Templates screen. 
 * Author: Craig
 */

import { StyleSheet } from "react-native";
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
        backgroundColor: lavenderBlush,
        height: '100%'
    },
    button: {
        backgroundColor: '#FFA500',
        paddingVertical: 0,
        alignItems: 'center',
        width: '50%',
        height: '100%',
        marginHorizontal: 0,
        alignSelf: 'center',
    },
    actbutton: {
        backgroundColor: '#FEBD79',
        paddingVertical: 0,
        alignItems: 'center',
        width: '50%',
        height: '100%',
        marginHorizontal: 0,
        marginVeritcal: 20,
        alignSelf: 'center',
    },
    buttonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
        marginVertical: 10
    },
    topbar: {
        flexDirection: 'row',
        width: '100%',
        backgroundColor: '#FFA500',
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginVertical: 20,
        textAlign: 'center',
        color: raisinBlack
      },
});

export default styles;