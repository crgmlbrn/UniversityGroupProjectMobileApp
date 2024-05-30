import { StyleSheet } from 'react-native';
import {
  raisinBlack,
  sandyBrown,
  lavenderBlush,
  mintGreen,
  peach,
  celestialBlue
} from '../assests/colors';

const GoalStyles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5E6E8',
    paddingVertical: 20,
    height: '100%'
  },
  card: {
    backgroundColor: '#4D9DE0',
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: 'black',
    padding: 15,
    marginBottom: 15,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    width: '90%',
    alignSelf: 'center'
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#302829',
  },
  cardSubtitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#302829',
    textAlign: 'right',
    textAlignVertical: 'bottom',

  },
  divider: {
    backgroundColor: '#F5E6E8',
    marginVertical: 10,

  },
  pbar: {
    width: '100%',
    animated: false,

  },
  detail: {
    fontSize: 14,
    color: '#302829',
    marginBottom: 0,

  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 20,
    textAlign: 'center',
    borderRadius: 5,
    color: '#302829',
    marginTop:'50'
  },
  listContainer: {
    paddingHorizontal: 10,
    paddingBottom: 110,
  },
  footerMessage: {
    textAlign: 'center',
    fontSize: 16,
    marginVertical: 20,
    color: '#4D9DE0',
  },
  row: {
    flexDirection: 'row'
  },
  innerContainer: {
    width: '80%',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    marginBottom: '-10%',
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
    color: 'black',
  },
  progressInput: {
    fontSize: 10,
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
    position: 'relative',
  },
  label: { // Input form label text
    fontSize: 18,
    color: '#534F4E',
    marginBottom: 10,
  },
  error: {
    color: 'red',
    marginBottom: 10,
    alignSelf: 'flex-start',
  },
  button: { // Submit button for input form
    backgroundColor: sandyBrown, // Orange submit button
    borderRadius: 25,
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginTop: 20,
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: raisinBlack,
    marginBottom: 10,

  },
  buttonText: { // Font size for input button
    color: lavenderBlush,
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default GoalStyles;
