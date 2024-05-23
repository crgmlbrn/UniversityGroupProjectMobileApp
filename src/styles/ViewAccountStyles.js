import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
     container: {
      flexGrow: 1,
      backgroundColor: '#86beff',
      padding: 20,
      
    }, 
    title: {
      fontSize: 24,
      fontWeight: 'bold',
      marginBottom: 20,
      textAlign: 'center',
    },
    dataContainer: {
      backgroundColor: 'white',
      padding: 15,
      borderRadius: 10,
      elevation: 3, 
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 2,
    },
    label: {
      fontSize: 18,
      color: '#333',
      marginBottom: 10,
    },
    value: {
      fontWeight: 'bold',
    },
    switchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginVertical: 10,
    },
    separator: {
      height: 1,
      backgroundColor: '#C0C0C0',
      marginVertical: 10,
    },
    loading: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      fontSize: 18,
    },
    logoutButton: {
      color: '#FF6347',
      marginTop: 10,
    },
    changePassButton:{
      color: 'FFA500'
    }
  });

  export default styles;