import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

const UserDetails = ({ route, navigation }) => {
    const { detail } = route.params;

    return (
        <View style={styles.container}>
            <Text style={styles.header}>{`View ${detail}`}</Text>
            <Text>{`Log of User Actions for ${detail}`}</Text>
            <Text>{`Account Creation Time for ${detail}`}</Text>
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
});

export default UserDetails;
