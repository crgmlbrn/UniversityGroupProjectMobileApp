// Created by Hal 180722370
// Stylesheet that contains all of the styles for the relevant goal screens and components
import { StyleSheet } from 'react-native';
import {
  raisinBlack,
  sandyBrown,
  lavenderBlush,
  mintGreen,
  peach,
  celestialBlue
} from '../assests/colors';

const GoalStyles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
        height: '100%',
    },
    card: {
        backgroundColor: '#4D9DE0',
        borderRadius: 10,
        borderWidth: 1.5,
        borderColor: 'black',
        padding: 15,
        marginBottom: 15,
        elevation: 5, // for Android
        shadowColor: '#000', // for iOS
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        
    },
    cardTitle: { // Title for the goal card
        fontSize: 18, 
        fontWeight: 'bold',
        color: '#302829',
    },
    cardSubtitle: { // Subtitle for the goal card
        fontSize: 16,
        fontWeight: 'bold',
        color: '#302829',
        textAlign: 'right',
        textAlignVertical: 'bottom',
        
    },
    divider: {
        backgroundColor: '#F5E6E8',
        marginVertical: 10,
        
    },
    pbar: {
        width: null,
        animated: false,
        
    },
    detail: {
        fontSize: 14,
        color: '#302829',
        marginBottom: 0,

    },
    title: { // 'Your Goals' title
      fontSize: 24,
      fontWeight: 'bold',
      marginVertical: 20,
      textAlign: 'center',
      borderRadius: 5,
      color: '#302829',
    },
    listContainer: { // Goal card showing goal and deadline
      paddingHorizontal: 10,
      paddingBottom: 20,
    },
    footerMessage: {
      textAlign: 'center',
      fontSize: 16,
      marginVertical: 20,
      color: '#4D9DE0',
    },
    row: {
        flexDirection: 'row'
    },
    container: {
        flexGrow: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F5E6E8',
        paddingVertical: 20,
      },
      innerContainer: {
        width: '80%',  // Width of input boxes
        alignItems: 'center',
      },
      separator: {
        width: '100%',
        height: 1,
        backgroundColor: '#534F4E',
        marginBottom: 20,
        
      },
      input: {
        padding: 2,
        height: 40,
        width: '60%',
        borderColor: '#FFA500',
        borderWidth: 1,
        borderRadius: 10,
        marginBottom: 10,
        paddingHorizontal: 50,
        backgroundColor: 'white',
        color: 'black',
      },
      progressInput:{
        fontSize: 10,
      },
      inputError: {
        borderColor: 'red',
      },
      switchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',  
        marginBottom: 20,
        position: 'relative',
      },
      label: { // Input form label text
        fontSize: 18,
        color: '#534F4E',
      },
      error: {
        color: 'red',
        marginBottom: 10,
        alignSelf: 'flex-start',
      },
      button: { // Submit button for input form
        backgroundColor: sandyBrown, // Orange submit button
        borderRadius: 10,
        paddingVertical: 10,
        paddingHorizontal: 20,
        marginTop: 50,
        alignSelf: 'center',
        borderWidth: 1,
        borderColor: raisinBlack

      },
      buttonText: { // Font size for input button
        color: lavenderBlush,
        fontSize: 18,
        fontWeight: 'bold',
      },
});

export default GoalStyles;
