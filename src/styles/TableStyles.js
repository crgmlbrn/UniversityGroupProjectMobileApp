
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  scrollContainer:{
    flexGrow: 1,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingVertical: 20,
  },
  title: {
      fontSize: 32,
      color: '#4BC7CF',
      fontWeight: 'bold',
      marginBottom: 10,

  },
  text: {
    fontSize: 16,
    color: 'black',
  },
  table: {
      alignContent: 'center',
      flex: 1,
      justifyContent: 'center',
      borderWidth: 0,
      borderColor: 'black',
      
    },
    rowHead: {
      flexDirection: 'row',
      backgroundColor: '#4BC7CF',
      height: 50,
      width: 300,
    },
    row: {
      flexDirection: 'row',
      backgroundColor: '#76D7EA',
      height: 50,
      width: 300,
    },
    cellHead: {
      flex: 1,
      borderWidth: 0,
      padding: 5,
      textAlign: 'center',
      color: 'black'
    },
    cell: {
      flex: 1,
      borderWidth: 0,
      padding: 5,
      textAlign: 'center',
      color: '#E8EAE8'
    },
    spacing: {
      marginBottom: 120, 
    },
});
  
  export default styles;