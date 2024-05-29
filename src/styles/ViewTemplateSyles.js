import { StyleSheet } from "react-native";
import colors from "../assests/colors";

const styles = StyleSheet.create({
    button: {
        backgroundColor: '#FFA500',
        paddingVertical: 0,
        alignItems: 'center',
        width: '50%',
        height: '100%',
        marginHorizontal: 0,
        alignSelf: 'center',
    },
    actbutton: {
        backgroundColor: '#FEBD79',
        paddingVertical: 0,
        alignItems: 'center',
        width: '50%',
        height: '100%',
        marginHorizontal: 0,
        marginTop: 0,
        alignSelf: 'center',
    },
    buttonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 10,
    },
    topbar: {
        flexDirection: 'row',
        width: '100%',
        backgroundColor: '#FFA500',
        alignItems: 'center',
        paddingVertical: 0,
        marginBottom: 15,
        height: 50
    },
});

export default styles;