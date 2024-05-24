// Made by Didrik
// Purpose: To create a stylesheet for the Change Password function to be used in the app. 
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 16,
    },
    box: {
      width: '100%',
      padding: 16,
      backgroundColor: '#f0f0f0',
      borderRadius: 8,
      marginBottom: 16,
    },
    input: {
      height: 40,
      borderColor: '#ccc',
      borderWidth: 1,
      paddingLeft: 8,
      borderRadius: 4,
    },
    display: {
      marginTop: 20,
      padding: 16,
      backgroundColor: '#e0e0e0',
      borderRadius: 8,
    },
    displayText: {
      fontSize: 16,
      color: '#333',
    },
  });

export default styles;