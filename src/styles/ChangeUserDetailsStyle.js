
/**
 * File: ChangeUserDetailsStyles.js
 * Description: This is the ChangeUserDetailsStyles.js File, Purpose is to create the styling for the 
 * change user details screen. 
 * Author: Didrik
 */


import { StyleSheet } from 'react-native';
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
    width: '80%',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: raisinBlack,
    textAlign: 'center',
    marginBottom: 20,
    textTransform: 'uppercase',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 300,
  },
  label: {
    flex: 1,
    color: 'black',
  },
  separator: {
    width: '100%',
    height: 1,
    backgroundColor: raisinBlack,
    marginBottom: 20,
  },
  input: {
    
    padding: 8,
    height: 40,
    width: '50%',
    borderColor: peach,
    borderWidth: 1,
    borderRadius: 10,
    marginBottom: 10,
    paddingHorizontal: 10,
    backgroundColor: mintGreen,
    color: raisinBlack,
  },
  inputError: {
    borderColor: 'red',
  },
  error: {
    color: 'red',
    marginBottom: 10,
    alignSelf: 'flex-start',
  },
  button: {
    backgroundColor: sandyBrown,
    borderRadius: 10,
    borderColor: raisinBlack,
    borderWidth: 1,
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginTop: 30,
    alignSelf: 'center',
  },
  buttonText: {
    color: lavenderBlush,
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default styles;
