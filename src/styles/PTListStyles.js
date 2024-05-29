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
    footerMessage: {
      textAlign: 'center',
      fontSize: 16,
      marginBottom: 120,
      marginTop: 20,
      color: raisinBlack,
    },
  });



export default styles;