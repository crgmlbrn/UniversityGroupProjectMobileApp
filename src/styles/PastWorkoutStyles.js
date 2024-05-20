import { StyleSheet } from "react-native";
import { rhinestoneGrey, crackedPepper, marineBlue, seaSerpent, skyBlue, lycheeRed } from '../assests/colors.js';

export const styles = StyleSheet.create({
    container: {
        height: '100%',
        backgroundColor: rhinestoneGrey
      },
      sectionTitle: {
        marginTop: 80,
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
      },
    workoutName:{
          paddingHorizontal: 15,
          width: 200,
          borderRadius: 10,
          color: marineBlue,
          fontSize: 14,
          fontWeight: 'bold'
      },
    workoutLocation:{
        paddingHorizontal: 15,
        borderRadius: 10,
        color: marineBlue,
        fontSize: 14,
        fontWeight: 'slightly-light'
      },
});