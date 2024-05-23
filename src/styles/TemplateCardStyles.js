//Harvey Orskov 22031281
// styles for templateCard and ViewTemplateCards
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({

  
  
    scrollContainer: {
        flexGrow: 1,
        padding: 20,
        backgroundColor: '#F5F5F5',
      },
      title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginVertical: 20,
        textAlign: 'center',
        backgroundColor: '#F5F5F5',
        color: 'black',
      },
    card: {
      backgroundColor: '#ADD8E6',
      borderRadius: 10,
      borderWidth: 1.5,
      borderColor: 'orange',
      padding: 15,
      marginBottom: 15,
      elevation: 5, // for Android
      shadowColor: '#000', // for iOS
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.3,
      shadowRadius: 4,

    },
    name: {
        color: '#000',
        fontSize: 20,
        fontWeight: 'bold',
    },
    description: {
        fontSize: 14,
        color: '#333',
        marginBottom: 5,
    },
    creator: {
        fontSize: 14,
        color: '#111'
    },
    follows: {
        fontSize: 12,
        color: '#111',
    },
    spacing: {
        marginBottom: 200, 
      },
    
    
    
});
export default styles;