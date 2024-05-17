import { StyleSheet } from "react-native";

const optstyles = StyleSheet.create({
    scrollContainer:{
        flexGrow: 1,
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
  });

export default optstyles;