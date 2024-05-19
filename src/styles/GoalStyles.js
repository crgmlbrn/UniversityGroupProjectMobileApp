//cardTitle, subtitle, divider, pbar, card, divider, detail, container, listContainer
import { StyleSheet } from 'react-native';

const GoalStyles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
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
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'black',
    },
    cardSubtitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: 'black',
        textAlign: 'right',
        textAlignVertical: 'bottom',
    },
    divider: {
        backgroundColor: '#C0C0C0',
        marginVertical: 10,
    },
    pbar: {
        width: null,
        animated: false
        
    },
    detail: {
        fontSize: 14,
        color: '#333',
        marginBottom: 5,
    },
    title: {
      fontSize: 24,
      fontWeight: 'bold',
      marginVertical: 20,
      textAlign: 'center',
      backgroundColor: '#F5F5F5',
      color: 'black',
    },
    listContainer: {
      paddingHorizontal: 10,
      paddingBottom: 20,
    },
    footerMessage: {
      textAlign: 'center',
      fontSize: 16,
      marginVertical: 20,
      color: '#333',
    }
});

export default GoalStyles;