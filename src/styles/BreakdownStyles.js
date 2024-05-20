import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    scrollContainer:{
        flexGrow: 1,
        padding: 20,
      },
      title: {
        fontSize: 32,
        color: '#4BC7CF',
        fontWeight: 'bold',
        marginBottom: 10,
  
    },
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    optionsContainer: {
      flexDirection: 'row',
      marginBottom: 20,
    },
    optionButton: {
      paddingHorizontal: 20,
      paddingVertical: 10,
      borderRadius: 5,
      borderWidth: 1,
      borderColor: '#ccc',
      marginRight: 10,
      backgroundColor: '#4BC7CF',
    },
    optionText: {
      fontSize: 16,
    },
    selectedOption: {
      backgroundColor: '#ccc',
    },
    contentContainer: {
      alignItems: 'center',
    },
    spacing: {
      marginBottom: 150, 
    },
  });

export default styles;