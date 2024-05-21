import { StyleSheet } from "react-native";
import { rhinestoneGrey, crackedPepper, marineBlue, seaSerpent, skyBlue, lycheeRed } from '../assests/colors.js';

export const styles = StyleSheet.create({
    container: {
        height: '100%',
        backgroundColor: rhinestoneGrey,
      },
    sectionTitle: {
        marginTop: 80,
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
      },
    decription: {
        width: '100%',
        flexDirection: 'row',
        justifyContent:'space-around',
        alignItems: 'center'
      },
  workoutName:{
          width: 200,
          color: crackedPepper,
          fontSize: 14,
          fontWeight: 'bold'
      },
  workoutDescription:{
      width: 200,
        color: crackedPepper,
        fontSize: 14,
        fontWeight: 'slightly-light'
      },  
  workoutDetails:{
        width: 100,
        color: crackedPepper,
        fontSize: 14,
        fontWeight: 'slightly-light'
      },
  items: {
      flexDirection: 'column',
      justifyContent: 'space-between',
      paddingVertical: 10
    },
  name: {
      backgroundColor: seaSerpent,
      paddingHorizontal: 10,
      paddingVertical: 10,
      flexDirection: 'row',
      justifyContent: 'space-between'
  },
  number: {
      width: 20,
      color: crackedPepper,
      fontSize: 14,
      fontWeight: 'bold',
      textAlign: 'center'
  },
  itemName: {
      width: 300,
      color: crackedPepper,
      fontSize: 14,
      fontWeight: 'bold'
  },
  body: {
      flexDirection: 'column',
      backgroundColor: skyBlue,
      padding: 10
  },
  bodyRow: {
      flexDirection: 'row',
      justifyContent: 'space-evenly'
  },
  exerciseText: {
      color: crackedPepper,
      fontSize: 14,
      fontWeight: 'slightly-light',
      textAlign: 'center'
  },
  card: {
    marginBottom: 15,
    elevation: 5, // for Android
    shadowColor: '#000', // for iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
});