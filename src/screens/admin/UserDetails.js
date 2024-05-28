// Made by Maulish
// Purpose: To create 
import  React, {useState, useEffect} from 'react';
import { View, Text, Button, CheckBox } from 'react-native';
import styles from '../../styles/UserDetailsStyles';

const UserDetails = ({ route, navigation }) => {

    const { user } = route.params;

    const [viewPTDetails, setViewPTDetails] = useState();
    const [viewPTApplication, setViewPTApplication] = useState();

    useEffect(()=>{
        setViewPTDetails(user['role'] === "PT");
        setViewPTApplication(user['appliedForPT'] === true);
    }, [])
    
    const renderPTDetails = () => {
        if (viewPTDetails){
            return (
                <>
            <Text>{`PT Description: ${user['description']}`}</Text>
            <Text>{`PT speciality: ${user['height']}`}</Text>
            <Text>{`PT Location: ${user['weight']}`}</Text>
            </>
            )
        } 
    }

    const renderPTApplication = () => {
        console.log('RENDER BUTTON? ', viewPTApplication);
        if(viewPTApplication){
            return(
            <>
                <Button title="View PT Application" onPress={() => {navigation.navigate('ViewPTApplication', {user: user})}}/>
            </>
            )
        }
    }
    

    return (
        <View style={styles.container}>
            <Text style={styles.header}>{`User Details`}</Text>
            <Text>{`Email: ${user.email}`}</Text>
            <Text>{`Name: ${user.name}`}</Text>
            <Text>{`Height: ${user.height}`}</Text>
            <Text>{`Weight: ${user.weight}`}</Text>
            {renderPTDetails()}
            {renderPTApplication()}
        </View>
    );
};

export default UserDetails;
