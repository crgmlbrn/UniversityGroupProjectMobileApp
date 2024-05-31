/**
 * File: UserDetailsStyles.js
 * Description: This is the UserDetailsStyles.js File, Purpose is to create the styling for the User Details Screen. 
 * Author: Oliver, Maulish
 */

import { StyleSheet } from "react-native";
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
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: lavenderBlush,
    paddingVertical: 20,
  },
  innerContainer: {
    width: '90%',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: raisinBlack,
    textAlign: 'center',
    marginBottom: 20,
    textTransform: 'uppercase',
  },
  separator: {
    width: '100%',
    height: 1,
    backgroundColor: raisinBlack,
    marginBottom: 20,
  },
  card: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  cardContent: {
    fontSize: 16,
    color: '#666',
    marginBottom: 5,
  },
  buttonContainer: {
    marginTop: 20,
    width: '100%',
  },
  button: {
    backgroundColor: sandyBrown,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: raisinBlack,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonText: {
    color: lavenderBlush,
    fontSize: 18,
    fontWeight: 'bold',
  },
  input: {
    height: 40,
    borderColor: peach,
    borderWidth: 1,
    paddingLeft: 10,
    color: 'black',
    backgroundColor: mintGreen,
    borderRadius: 5,
    marginBottom: 10,
    width: '100%',
  },
  inputError: {
    borderColor: 'red',
  },
  error: {
    color: 'red',
    marginBottom: 10,
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 10,
    width: '100%',
  },
  label: {
    fontSize: 18,
    color: raisinBlack,
    marginBottom: 10,
  },
});

export default styles;
