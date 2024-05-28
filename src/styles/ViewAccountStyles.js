import { StyleSheet } from "react-native";
import {
  raisinBlack,
  sandyBrown,
  lavenderBlush,
  mintGreen,
  peach,
  celestialBlue
} from '../assests/colors';

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: lavenderBlush,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: raisinBlack,
  },
  dataContainer: {
    backgroundColor: mintGreen,
    padding: 15,
    borderRadius: 10,
    elevation: 3,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    borderColor: peach,
    borderWidth: 1,
  },
  label: {
    fontSize: 18,
    color: raisinBlack,
    marginBottom: 10,
  },
  value: {
    fontWeight: 'bold',
    color: raisinBlack,
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 10,
  },
  separator: {
    height: 1,
    backgroundColor: peach,
    marginVertical: 10,
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 18,
    color: raisinBlack,
  },
  logoutButton: {
    color: sandyBrown,
    marginTop: 10,
  },
  changePassButton: {
    color: sandyBrown,
  }
});

export default styles;
