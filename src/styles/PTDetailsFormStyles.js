/**
 * File: PTDetailsFormStyles.js
 * Description: This is the PTDetailsFormStyles.js File, Purpose is to create the styling for the personal trainer details form. 
 * Author: Harvey, Maulish
 */
import { StyleSheet } from "react-native";
import { raisinBlack, lavenderBlush } from "../assests/colors";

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
    separator: {
      width: '100%',
      height: 1,
      backgroundColor: '#534F4E',
      marginBottom: 20,
    },
    input: {
      height: 40,
      width: '100%',
      borderColor: '#FFA500',
      borderWidth: 1,
      borderRadius: 10,
      marginBottom: 10,
      paddingHorizontal: 10,
      backgroundColor: 'white',
      color: 'black'

      
    },
    textArea: {
      height: 100,
      width: '100%',
      borderColor: '#FFA500',
      borderWidth: 1,
      borderRadius: 10,
      marginBottom: 10,
      paddingHorizontal: 10,
      backgroundColor: 'white',
      textAlignVertical: 'top',
      color: 'black'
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
        backgroundColor: '#FFA500',
        borderRadius: 10,
        paddingVertical: 10,
        paddingHorizontal: 20,
        marginTop: 30,
        alignSelf: 'center',
    },
    buttonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
  });

  export default styles;