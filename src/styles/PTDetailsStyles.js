import { StyleSheet} from "react-native";

const styles = StyleSheet.create({
    container: {
      flexGrow: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
      backgroundColor: '#F5F5F5',
    },
    title: {
      fontSize: 24,
      fontWeight: 'bold',
      color: 'black',
      textAlign: 'center',
      marginBottom: 20,
      textTransform: 'uppercase',
    },
    detail: {
      fontSize: 16,
      color: '#333',
      marginBottom: 10,
      textAlign: 'left',
      width: '100%',
    },
    card: {
      width: '100%',
      borderRadius: 10,
      borderColor: '#FFA500',
      padding: 15,
      marginBottom: 10,
    },
    cardTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      color: '#333',
      textAlign: 'center',
    },
  });

  
  export default styles;