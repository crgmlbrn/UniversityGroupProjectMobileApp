
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingVertical: 40,
  },
  text: {
    fontSize: 16,
    color: 'black',
  },
  tableContainer: {
    borderRadius: 10,
    overflow: "hidden",
  },
  table: {
      
      alignContent: 'center',
      flex: 1,
      justifyContent: 'center',
      borderWidth: 0,
      borderColor: 'black',
      padding: 0,
      
    },
    
    row: {
      flexDirection: 'row',
      backgroundColor: '#76D7EA',
      minheight: 75,
      width: 300,
      borderBottomWidth: 1,
      borderBottomColor: "#FFF",
    },
    cellHead: {
      flex: 1,
      borderWidth: 0,
      padding: 5,
      textAlign: 'center',
      color: '#000',
      fontSize: 18,
    },
    
    cell: {
      flex: 1,
      borderWidth: 0,
      padding: 5,
      textAlign: 'center',
      color: '#E8EAE8',
      textAlignVertical: 'center'
    },

});
  
  export default styles;