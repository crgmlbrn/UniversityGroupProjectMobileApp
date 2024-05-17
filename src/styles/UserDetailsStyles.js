import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#E3F2FD',
      padding: 20,
    },
    title: {
      fontSize: 24,
      fontWeight: 'bold',
      color: 'black',
      textAlign: 'center',
      marginBottom: 20,
      textTransform: 'uppercase',
    },
    input: {
      height: 40,
      borderColor: '#FFA500', 
      borderWidth: 1,
      borderRadius: 10,
      marginBottom: 20,
      paddingHorizontal: 10,
      backgroundColor: 'white',
      fontFamily: 'Public Sans',
    },
    inputError: {
      borderColor: 'red',
    },
    switchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 20,
    },
    label: {
      fontSize: 18,
      color: '#333',
    },
    error: {
      color: 'red',
      marginBottom: 10,
    },
    button: {
      backgroundColor: '#FFA500',
      borderRadius: 10,
      paddingVertical: 10,
      alignItems: 'center',
    },
    buttonText: {
      color: 'white',
      fontSize: 18,
      fontWeight: 'bold',
      fontFamily: 'Public Sans',
    },
  });

  export default styles;