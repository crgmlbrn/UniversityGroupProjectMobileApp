/**
 * File: ViewAccountStyles.js
 * Description: This is the ViewAccountStyles.js File, Purpose is to create the styling for the View Account Styles.
 * Author: Ollie, Maulish
 */


import { StyleSheet } from 'react-native';
import {
  raisinBlack,
  sandyBrown,
  lavenderBlush,
  mintGreen,
  peach,
  celestialBlue
} from '../assests/colors';

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: lavenderBlush,
    padding: 20,
  },
  logoutButtonContainer: {
    padding:20
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: raisinBlack,
  },
  dataContainer: {
    backgroundColor: mintGreen,
    padding: 15,
    borderRadius: 10,
    elevation: 3,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    borderColor: peach,
    borderWidth: 1,
    marginVertical: 10,
  },
  label: {
    fontSize: 18,
    color: raisinBlack,
    marginBottom: 5,
  },
  detail: {
    fontWeight: 'bold',
    color: raisinBlack,
    marginBottom: 15,
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 10,
  },
  separator: {
    height: 1,
    backgroundColor: peach,
    marginVertical: 10,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 18,
    color: raisinBlack,
  },
  button: {
    backgroundColor: sandyBrown,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    borderColor: raisinBlack,
    borderWidth: 1,
    shadowColor: raisinBlack,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    marginTop: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonContainer: {
    marginTop: 10, // Maintain the original top margin
  },
  buttonText: {
    color: lavenderBlush,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  logoutButton: {
    color: sandyBrown,
    marginTop: 10,
  },
  changePassButton: {
    color: sandyBrown,
  },
  form: {
    marginBottom: 20,
  },
  formField: {
    marginBottom: 15,
  },
  apltext: {
    color: raisinBlack,
    textAlign: 'center',
    fontWeight: 'bold',

  }
});

export default styles;
