// Created by Hal 180722370
//Stylesheet that contains all of the styles for the relevant goal screens and components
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
    },
    row: {
        flexDirection: 'row'
    },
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

export default GoalStyles;