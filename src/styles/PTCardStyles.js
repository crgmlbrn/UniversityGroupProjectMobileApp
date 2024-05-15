import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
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
    title: {
      fontSize: 18,
      fontWeight: 'bold',
      color: 'black',
    },
    divider: {
      backgroundColor: '#C0C0C0',
      marginVertical: 10,
    },
    detail: {
      fontSize: 14,
      color: '#333',
      marginBottom: 5,
    },
  });

  export default styles;