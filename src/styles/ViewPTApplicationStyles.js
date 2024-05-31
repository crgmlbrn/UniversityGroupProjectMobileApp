/**
 * File: ViewPTApplicationStyles.js
 * Description: This is the ViewPTApplicationStyles.js File, Purpose is to create the styling for the View 
 * Personal Trainer Application screen. 
 * Author: Maulish, Harvey
 */

import { StyleSheet } from "react-native";


const styles = StyleSheet.create({
    container: {
      flexGrow: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#E3F2FD', 
      paddingVertical: 20,
    },
    title: {
      fontSize: 24,
      fontWeight: 'bold',
      color: 'black',
      textAlign: 'center',
      marginBottom: 20,
      textTransform: 'uppercase',
    },
    separator: {
      width: '100%',
      height: 1,
      backgroundColor: '#C0C0C0',
      marginBottom: 20,
    },
    detailLabel: {
      fontSize: 18,
      fontWeight: 'bold',
      color: 'black',
      marginBottom: 10,
    },
    detail: {
      fontSize: 16,
      color: '#333',
      marginBottom: 20,
    },
    buttonContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      width: '80%',
      marginTop: 20,
    },
    approveButton: {
      backgroundColor: 'green',
      borderRadius: 10,
      paddingVertical: 10,
      paddingHorizontal: 20,
    },
    rejectButton: {
      backgroundColor: 'red',
      borderRadius: 10,
      paddingVertical: 10,
      paddingHorizontal: 20,
    },
    buttonText: {
      color: 'white',
      fontSize: 18,
      fontWeight: 'bold',
    },
  });
  

export default styles;