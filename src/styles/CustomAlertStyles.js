
/**
 * File: CustomAlertStyles.js
 * Description: This is the CustomAlertStyles.js File, Purpose is to create the styling for the custom alerts. 
 * Author: Craig, Maulish
 */

import { StyleSheet } from "react-native";
import { raisinBlack,
  steelBlue,
  celestialBlue,
  iceBlue,
  mintGreen,
  lavenderBlush,
  sandyBrown,
  peach } from '../assests/colors.js';

const styles = StyleSheet.create({
    modal: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    alertContainer: {
      width: '80%',
      backgroundColor: lavenderBlush,
      padding: 20,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: peach,
      alignItems: 'center',
    },
    alertMessage: {
      color: raisinBlack,
      fontSize: 16,
      marginBottom: 20,
      textAlign: 'center',
    },
    button: {
      backgroundColor: sandyBrown,
      borderRadius: 10,
      paddingVertical: 10,
      paddingHorizontal: 20,
    },
    buttonText: {
      color: lavenderBlush,
      fontSize: 18,
      fontWeight: 'bold',
    },
  });

  
  export default styles;