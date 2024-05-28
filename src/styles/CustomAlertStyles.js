import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    modal: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    alertContainer: {
      width: '80%',
      backgroundColor: '#E3F2FD',
      padding: 20,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: '#FFA500',
      alignItems: 'center',
    },
    alertMessage: {
      color: '#333',
      fontSize: 16,
      marginBottom: 20,
      textAlign: 'center',
    },
    button: {
      backgroundColor: '#FFA500',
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