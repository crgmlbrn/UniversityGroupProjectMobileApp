import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#E3F2FD', // Light blue background color
    paddingVertical: 20,
  },
  innerContainer: {
    width: '80%',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#534F4E', // Dark gray color for text
    textAlign: 'center',
    marginBottom: 20,
    textTransform: 'uppercase',
  },
  separator: {
    width: '100%',
    height: 1,
    backgroundColor: '#534F4E', // Dark gray color for separator
    marginBottom: 20,
  },
  input: {
    height: 40,
    width: '100%',
    borderColor: '#FFA500', // Orange border color
    borderWidth: 1,
    borderRadius: 10,
    marginBottom: 10,
    paddingHorizontal: 10,
    backgroundColor: '#FFFFFF', // White background for input
    color: '#000000', // Black text color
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
    backgroundColor: '#FFA500', // Orange background for button
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginTop: 30,
    alignSelf: 'center',
  },
  buttonText: {
    color: '#FFFFFF', // White text color for button
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default styles;
