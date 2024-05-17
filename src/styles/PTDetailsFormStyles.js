import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container: {
      flexGrow: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#87CEEB', // Blue background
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
    input: {
      height: 40,
      width: '100%',
      borderColor: '#FFA500', // Medium orange
      borderWidth: 1,
      borderRadius: 10,
      marginBottom: 10,
      paddingHorizontal: 10,
      backgroundColor: 'white',
    },
    textArea: {
      height: 100,
      width: '100%',
      borderColor: '#FFA500', // Medium orange
      borderWidth: 1,
      borderRadius: 10,
      marginBottom: 10,
      paddingHorizontal: 10,
      backgroundColor: 'white',
      textAlignVertical: 'top',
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
      backgroundColor: '#FFA500', // Medium orange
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