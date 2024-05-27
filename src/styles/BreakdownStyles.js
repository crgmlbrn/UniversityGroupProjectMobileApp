import { StyleSheet } from "react-native";
import colors from "../assests/colors";

const styles = StyleSheet.create({
    scrollContainer:{
        flexGrow: 1,
        padding: 20,
        backgroundColor: '#F5E6E8',
      },
      title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#302829',
        textAlign: 'center',
        marginBottom: 0,
        textTransform: 'uppercase',
  
    },
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#F5E6E8',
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
      marginBottom: 50, 
    },
    button: {
      backgroundColor: '#FFA500',
      paddingVertical: 10,
      alignItems: 'center',
      width: 130,
      height: 50,
      marginHorizontal: 0,
      marginTop: 30,
      alignSelf: 'center',
  },
  actbutton: {
    backgroundColor: '#FEBD79',
    paddingVertical: 10,
    alignItems: 'center',
    width: 130,
    height: 50,
    marginHorizontal: 0,
    marginTop: 30,
    alignSelf: 'center',
},
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
},
topbar: {
  flexDirection: 'row',
  width: '100%',
  backgroundColor: '#FFA500',
   
   
}
  });

export default styles;