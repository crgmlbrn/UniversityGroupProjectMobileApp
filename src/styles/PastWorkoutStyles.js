/**
 * File: PastWorkoutStyles.js
 * Description: This is the PastWorkoutStyles.js File, Purpose is to create the styling for the past workout screen.
 * Author: Ollie
 */


import {StyleSheet} from 'react-native';
import {
    raisinBlack,
    sandyBrown,
    lavenderBlush,
    mintGreen,
    peach,
    celestialBlue
  } from '../assests/colors';

export const styles = StyleSheet.create({
  container: {
    height: '100%',
    backgroundColor: lavenderBlush,
  },
  Wrapper: {
    paddingHorizontal: 20,
  },
  sectionTitle: {
    width: '100%',
    flexDirection: 'column',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  centeredHeader: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  workoutName: {
    color: raisinBlack,
    fontSize: 24,
    fontWeight: 'bold',
  },
  workoutDescription: {
    color: raisinBlack,
    fontSize: 18,
    fontWeight: '400',
    textAlign: 'center',
  },
  workoutDetails: {
    color: raisinBlack,
    fontSize: 16,
    fontWeight: '400',
    textAlign: 'center',
  },
  items: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  name: {
    backgroundColor: celestialBlue,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  number: {
    width: 20,
    color: raisinBlack,
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  itemName: {
    width: 300,
    color: raisinBlack,
    fontSize: 14,
    fontWeight: 'bold',
  },
  body: {
    flexDirection: 'column',
    padding: 10,
  },
  bodyRow: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },
  exerciseText: {
    color: raisinBlack,
    fontSize: 14,
    fontWeight: '400',
    textAlign: 'center',
  },
  exerciseCard: {
    borderRadius: 10,
    borderColor: peach,
    borderWidth: 1,
    backgroundColor: mintGreen,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 5,
    left: 20,
    right: 20,
    
    paddingHorizontal: 20, // Add padding to the sides
  },
  buttonText: {
    color: lavenderBlush,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  button: {
    backgroundColor: sandyBrown,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    borderColor: raisinBlack,
    borderWidth: 1,
    width: '100%',
    marginBottom: 10,
    shadowColor: raisinBlack,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  shareButtonContainer: {
    padding: 20,
  }
});
