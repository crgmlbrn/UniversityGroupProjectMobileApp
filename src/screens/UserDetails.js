import React from 'react';
import { View, Text, Button, StyleSheet, CheckBox } from 'react-native';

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

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    header: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    checkboxContainer: {
        flexDirection: 'row',
        marginBottom: 20,
        alignItems: 'center',
    },
    label: {
        margin: 8,
    },
});

export default UserDetails;
