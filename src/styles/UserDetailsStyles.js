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
      color: '#534F4E',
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
      color: 'black',
      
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
    },
    label: {
      fontSize: 18,
      color: '#534F4E',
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