import { StyleSheet } from 'react-native';
import {
    raisinBlack,
    sandyBrown,
    lavenderBlush,
    mintGreen,
    peach,
    celestialBlue
} from '../assests/colors';

const styles = StyleSheet.create({
<<<<<<< HEAD
  container: {
      flexGrow: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#F5E6E8',
      paddingVertical: 20,
  },
  innerContainer: {
      width: '80%',
      alignItems: 'center',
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
  input: {
      height: 40,
      width: '100%',
      borderColor: '#FFA500',
      borderWidth: 1,
      borderRadius: 10,
      marginBottom: 10,
      paddingHorizontal: 10,
      backgroundColor: 'white',
      color: '#000'
  },
  inputError: {
      borderColor: 'red',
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
=======
    container: {
        flexGrow: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: lavenderBlush,
        paddingVertical: 20,
    },
    innerContainer: {
        width: '80%',
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: raisinBlack,
        textAlign: 'center',
        marginBottom: 20,
        textTransform: 'uppercase',
    },
    separator: {
        width: '100%',
        height: 1,
        backgroundColor: raisinBlack,
        marginBottom: 20,
    },
    input: {
        height: 40,
        width: '100%',
        borderColor: sandyBrown,
        borderWidth: 1,
        borderRadius: 25,
        marginBottom: 10,
        paddingHorizontal: 10,
        backgroundColor: 'white',
        color: raisinBlack,
    },
    inputError: {
        borderColor: 'red',
    },
    error: {
        color: 'red',
        marginBottom: 10,
        alignSelf: 'flex-start',
    },
    button: {
        backgroundColor: sandyBrown,
        borderRadius: 25,
        borderColor: raisinBlack,
        borderWidth: 1,
        paddingVertical: 10,
        paddingHorizontal: 20,
        marginTop: 30,
        alignSelf: 'center',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: raisinBlack,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    buttonText: {
        color: lavenderBlush,
        fontSize: 18,
        fontWeight: 'bold',
    },
>>>>>>> 508d5a3fcbd9721eeafa8b40b9699e3196184880
});

export default styles;
