import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const UserCard = ({ user, onPress }) => {
    const [expanded, setExpanded] = useState(false);

    return (
        <TouchableOpacity style={styles.card} onPress={() => setExpanded(!expanded)}>
            <View>
                <Text style={styles.email}>{user.email}</Text>
                <Text style={styles.name}>{user.name}</Text>
                <Text style={styles.creationTime}>{`Created on: ${user.creationTime}`}</Text>
            </View>
            {expanded && (
                <View style={styles.expandedSection}>
                    <Text style={styles.detailsHeader}>User Details</Text>
                    <Text style={styles.detail}>Email: {user.email}</Text>
                    <Text style={styles.detail}>Name: {user.name}</Text>
                    <Text style={styles.detail}>Log of User Actions: {/* Placeholder for user log */}</Text>
                    <Text style={styles.detail}>Account Creation Time: {user.creationTime}</Text>
                    <Text style={styles.detail}>Applied for PT: {user.isPTApplication ? 'Yes' : 'No'}</Text>
                    <Text style={styles.delete} onPress={onPress}>Delete Account</Text>
                </View>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 15,
        marginVertical: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.8,
        shadowRadius: 2,
        elevation: 1,
    },
    email: {
        fontSize: 16,
        fontWeight: 'bold',
        color: 'black',
    },
    name: {
        fontSize: 14,
        color: 'black',
    },
    creationTime: {
        fontSize: 12,
        color: 'grey',
    },
    expandedSection: {
        marginTop: 10,
    },
    detailsHeader: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 5,
        color: 'black',
    },
    detail: {
        fontSize: 14,
        marginVertical: 2,
        color: 'black',
    },
    delete: {
        fontSize: 14,
        color: 'red',
        marginTop: 10,
    },
});

export default UserCard;
