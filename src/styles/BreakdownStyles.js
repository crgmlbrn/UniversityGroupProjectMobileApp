/**
 * File: BreakdownStyles.js
 * Description: This is the BreakdownStyles.js File, Purpose is to create the styling for the breakdown screen. 
 * Author: Craig, Ollie & Harvey
 */

import { StyleSheet } from "react-native";
import {raisinBlack} from "../assests/colors";

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#F5E6E8',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#302829',
    textAlign: 'center',
    marginBottom: 0,
    textTransform: 'uppercase',

  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5E6E8',
  },
  optionsContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  optionButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#ccc',
    marginRight: 10,
    backgroundColor: '#4BC7CF',
  },
  optionText: {
    fontSize: 16,
  },
  selectedOption: {
    backgroundColor: '#ccc',
  },
  contentContainer: {
    alignItems: 'center',
  },
  spacing: {
    marginBottom: 50,
  },
  button: {
    backgroundColor: '#FFA500',
    paddingVertical: 0,
    alignItems: 'center',
    width: '33%',
    height: '100%',
    marginHorizontal: 0,
    marginVeritcal: 20,
    alignSelf: 'center',
  },
  actbutton: {
    backgroundColor: '#FEBD79',
    paddingVertical: 0,
    alignItems: 'center',
    width: '34%',
    height: '100%',
    marginHorizontal: 0,
    marginVeritcal: 20,
    alignSelf: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  topbar: {
    flexDirection: 'row',
    width: '100%',
    backgroundColor: '#FFA500',
    alignItems: 'center',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 18,
    color: '#302829',
  },
  BMICard: {
    borderRadius: 25,
    alignItems: 'center',
    width: '95%',
    borderWidth: 1,    
    borderColor: raisinBlack
  },
  bmitext: {
    color: '#302829',
    textAlign: 'center',
    fontSize: 20,
    padding: 5,
    width:300,
  }
});

export default styles;