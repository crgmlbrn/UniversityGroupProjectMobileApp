/**
 * File: PTListStyles.js
 * Description: This is the PTListStyles.js File, Purpose is to create the styling for the personal trainer list.
 * Author: Maulish, Craig
 */
import { StyleSheet} from "react-native";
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
      flexGrow : 1,
      padding: 20
    },
    spacer: {
      marginBottom: 120,
    },
  });



export default styles;