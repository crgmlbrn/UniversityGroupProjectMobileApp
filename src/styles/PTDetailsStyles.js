import { StyleSheet} from "react-native";

const styles = StyleSheet.create({
    container: {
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
    separator: {
        width: '100%',
        height: 1,
        backgroundColor: '#534F4E',
        marginBottom: 20,
    },
    detailContainer: {
      marginBottom: 20,
    },
    label: {
      fontSize: 16,
      color: '#333',
      fontWeight: 'bold',
      marginBottom: 10,
    },
    detail: {
      fontWeight: 'normal',
    },
    drawer: {
      width: '100%',
      backgroundColor: '#E3F2FD',
      padding: 20,
      borderRadius: 40,
      alignItems: 'center',
    },
    drawerTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      marginBottom: 10,
    },
    card: {
      width: '90%',
      borderRadius: 10,
      borderColor: '#FFA500',
      padding: 15,
      marginBottom: 10,
      alignItems: 'center',
    },
    cardTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      color: '#333',
      textAlign: 'center',
    },
  });

  
  export default styles;