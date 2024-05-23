// Made by Maulish
// Purpose: To create 
import React from 'react';
import { View, Text, Button, CheckBox } from 'react-native';
import styles from '../../styles/UserDetailsStyles';

const UserDetails = ({ route, navigation }) => {
    const { detail, isPTApplication } = route.params;

    return (
        <View style={styles.container}>
            <Text style={styles.header}>{`User Details`}</Text>
            <Text>{`Email: ${detail.email}`}</Text>
            <Text>{`Name: ${detail.name}`}</Text>
            <Text>{`Log of User Actions`}</Text>
            <Text>{`Account Creation Time: ${detail.creationTime}`}</Text>
            <View style={styles.checkboxContainer}>
                <CheckBox
                    value={isPTApplication}
                    disabled
                />
                <Text style={styles.label}>Applied for Personal Trainer</Text>
            </View>
            <Button title="Delete Account" onPress={() => navigation.navigate('ViewUserList')} />
        </View>
    );
};

export default UserDetails;
