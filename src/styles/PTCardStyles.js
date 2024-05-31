/**
 * File: PTCardStyles.js
 * Description: This is the PTCardStyles.js File, Purpose is to create the styling for the personal trainer cards. 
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
    card: {
      backgroundColor: mintGreen,
      borderRadius: 10,
      borderWidth: 1.5,
      borderColor: peach,
      padding: 15,
      marginBottom: 15
    },
    title: {
      fontSize: 18,
      fontWeight: 'bold',
      color: raisinBlack,
    },
    divider: {
      backgroundColor: lavenderBlush,
      marginVertical: 10,
    },
    detail: {
      fontSize: 14,
      color: raisinBlack,
      marginBottom: 5,
    },
  });

  export default styles;