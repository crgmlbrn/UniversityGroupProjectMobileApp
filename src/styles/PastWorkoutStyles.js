import { StyleSheet } from "react-native";
import { raisinBlack,
  steelBlue,
  celestialBlue,
  iceBlue,
  mintGreen,
  lavenderBlush,
  sandyBrown,
  peach } from '../assests/colors.js';

export const styles = StyleSheet.create({
    container: {
        height: '100%',
        backgroundColor: lavenderBlush,
      },
    sectionTitle: {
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
          color: raisinBlack,
          fontSize: 14,
          fontWeight: 'bold'
      },
  workoutDescription:{
      width: 200,
        color: raisinBlack,
        fontSize: 14,
        fontWeight: 'slightly-light'
      },  
  workoutDetails:{
        width: 100,
        color: raisinBlack,
        fontSize: 14,
        fontWeight: 'slightly-light'
      },
  items: {
      flexDirection: 'column',
      justifyContent: 'space-between',
      paddingVertical: 10
    },
  name: {
      backgroundColor: iceBlue,
      paddingHorizontal: 10,
      paddingVertical: 10,
      flexDirection: 'row',
      justifyContent: 'space-between'
  },
  number: {
      width: 20,
      color: raisinBlack,
      fontSize: 14,
      fontWeight: 'bold',
      textAlign: 'center'
  },
  itemName: {
      width: 300,
      color: raisinBlack,
      fontSize: 14,
      fontWeight: 'bold'
  },
  body: {
      flexDirection: 'column',
      backgroundColor: mintGreen,
      padding: 10
  },
  bodyRow: {
      flexDirection: 'row',
      justifyContent: 'space-evenly'
  },
  exerciseText: {
      color: raisinBlack,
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