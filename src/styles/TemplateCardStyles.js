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
        color: '#534F4E',
        textAlign: 'center',
        marginBottom: 20,
        textTransform: 'uppercase',
  
    },
    card: {
        backgroundColor: '#4BC7CF',
        borderRadius: 10,
        padding: 15,
        marginVertical: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.8,
        shadowRadius: 2,
        elevation: 1,
    },
    name: {
        color: '#000',
        fontSize: 20,
        fontWeight: 'bold',
    },
    description: {
        fontSize: 16,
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
        marginBottom: 100, 
      },
    
    
    
});
export default styles;