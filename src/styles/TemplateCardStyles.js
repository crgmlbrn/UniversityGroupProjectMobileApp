
/**
 * File: TemplateCardStyles.js
 * Description: This is the TemplateCardStyles.js File, Purpose is to create the styling for 
 * the templateCard and ViewTemplateCards
 * Author: Harvey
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
  container: {
    height: '100%',
    width: '100%',
    backgroundColor: lavenderBlush,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 20,
    textAlign: 'center',
    color: raisinBlack,
  },
  scrollContainer: {
        flexGrow: 1,
        padding: 20,
      },
    card: {
      backgroundColor: mintGreen,
      borderRadius: 10,
      borderWidth: 1.5,
      borderColor: peach,
      padding: 15,
      marginBottom: 15
    },
    name: {
        color: raisinBlack,
        fontSize: 20,
        fontWeight: 'bold',
    },
    description: {
        fontSize: 14,
        color: raisinBlack,
        marginBottom: 5,
    },
    creator: {
        fontSize: 14,
        color: raisinBlack
    },
    follows: {
        fontSize: 12,
        color: raisinBlack,
    },
    spacing: {
        marginBottom: 200, 
      }
    
});
export default styles;