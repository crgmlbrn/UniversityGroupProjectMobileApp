/**
 * File: userCardStyles.js
 * Description: This is the userCardStyles.js File, Purpose is to create the styling for the User Cards. 
 * Author: Craig
 */

import { StyleSheet} from "react-native";

export const userCardStyles = StyleSheet.create({
    card: {
      backgroundColor: '#fff',
      borderRadius: 10,
      padding: 15,
      marginVertical: 10,
      shadowColor: '#000',
      shadowOffset: {width: 0, height: 2},
      shadowOpacity: 0.8,
      shadowRadius: 2,
      elevation: 1,
    },
    email: {
      fontSize: 16,
      fontWeight: 'bold',
      color: 'black',
    },
    name: {
      fontSize: 14,
      color: 'black',
    },
    creationTime: {
      fontSize: 12,
      color: 'grey',
    },
    expandedSection: {
      marginTop: 10,
    },
    detailsHeader: {
      fontSize: 16,
      fontWeight: 'bold',
      marginBottom: 5,
      color: 'black',
    },
    detail: {
      fontSize: 14,
      marginVertical: 2,
      color: 'black',
    },
    delete: {
      fontSize: 14,
      color: 'red',
      marginTop: 10,
    },
  });