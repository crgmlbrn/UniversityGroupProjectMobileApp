import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container: {
      flexGrow: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#E3F2FD',
      paddingVertical: 20,
    },
    innerContainer: {
        width: '80%',
        alignItems: 'center',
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
    input: {
      height: 40,
      width: '80%',
      borderColor: '#FFA500',
      borderWidth: 1,
      borderRadius: 10,
      marginBottom: 20,
      paddingHorizontal: 10,
      backgroundColor: 'white',
    },
    textArea: {
      width: '80%',
      minHeight: 100,
      borderColor: '#FFA500',
      borderWidth: 1,
      borderRadius: 10,
      marginBottom: 20,
      paddingHorizontal: 10,
      paddingVertical: 10,
      backgroundColor: 'white',
    },
    inputError: {
      borderColor: 'red',
    },
    error: {
      color: 'red',
      marginBottom: 10,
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