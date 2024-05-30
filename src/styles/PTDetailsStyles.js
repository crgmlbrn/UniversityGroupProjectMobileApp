/**
 * File: PTDetailsStyles.js
 * Description: This is the PTDetailsStyles.js File, Purpose is to create the styling for the personal trainer details. 
 * Author: Maulish
 */
import { StyleSheet} from "react-native";
import {
  raisinBlack,
  sandyBrown,
  lavenderBlush,
  mintGreen,
  peach,
  celestialBlue
} from '../assests/colors.js';

const styles = StyleSheet.create({
    container: {
      height: '100%',
      paddingHorizontal: 15,
      backgroundColor: lavenderBlush,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: raisinBlack,
        textAlign: 'center',
        textTransform: 'uppercase',
    },
    separator: {
        width: '100%',
        height: 1,
        backgroundColor: raisinBlack,
        marginVertical: 20,
    },
    label: {
      fontSize: 16,
      color: raisinBlack,
      fontWeight: 'bold',
    },
    detail: {
      fontWeight: 'normal',
      color: raisinBlack,
    },
    drawer: {
      width: '100%',
      backgroundColor: lavenderBlush,
      alignItems: 'center',
    },
    drawerTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      marginBottom: 10,
      color:raisinBlack
    },
    card: {
      width: '90%',
      borderRadius: 10,
      borderColor: lavenderBlush,
      padding: 15,
      marginBottom: 10,
      alignItems: 'center',
    },
    cardTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      color: raisinBlack,
      textAlign: 'center',
    },
    spacer: {
      marginBottom: 200
    }
  });

  
  export default styles;