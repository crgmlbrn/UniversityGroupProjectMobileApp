import { StyleSheet } from "react-native";
import { lavenderBlush, mintGreen, raisinBlack, peach } from "../assests/colors";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        height: '100%',
        backgroundColor: lavenderBlush,
    },
    scrollContainer: {
        flexGrow: 1,
        //padding: 20,
        paddingHorizontal: 10,
        paddingBottom: 20,
        backgroundColor: lavenderBlush,
      },
      title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: raisinBlack,
        textAlign: 'center',
        marginBottom: 20,
        textTransform: 'uppercase',
  
    },
    card: {
        backgroundColor: mintGreen,
        borderRadius: 10,
        borderWidth: 1.5,
        borderColor: peach,
        padding: 15,
        marginBottom: 15,
        elevation: 5, // for Android
        shadowColor: '#000', // for iOS
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
  
      },
    name: {
        color: raisinBlack,
        fontSize: 20,
        fontWeight: 'bold',
    },
    description: {
        fontSize: 14,
        color: raisinBlack,
        marginBottom: 5,
    },
    
});
export default styles;