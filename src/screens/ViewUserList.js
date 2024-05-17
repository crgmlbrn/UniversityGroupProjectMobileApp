import React, { useState } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import UserCard from '../components/UserCard';
import SearchBar from '../components/SearchBar';

const users = [
    {
        email: 'user1@example.com',
        name: 'User One',
        creationTime: '2023-01-01',
        isPTApplication: true,
    },
    {
        email: 'user2@example.com',
        name: 'User Two',
        creationTime: '2023-02-01',
        isPTApplication: false,
    },
    {
        email: 'user3@example.com',
        name: 'User Three',
        creationTime: '2023-03-01',
        isPTApplication: true, // New user who applied for PT
    },
    // Add more users here
];

const ViewUserList = ({ navigation }) => {
    const [filteredUsers, setFilteredUsers] = useState(users);

    const handleSearch = (query) => {
        const filtered = users.filter(user =>
            user.email.includes(query) ||
            user.name.includes(query) ||
            user.creationTime.includes(query)
        );
        setFilteredUsers(filtered);
    };

    const handleFilter = () => {
        const filtered = users.filter(user => user.isPTApplication);
        setFilteredUsers(filtered);
    };

    return (
        <View style={styles.container}>
            <SearchBar onSearch={handleSearch} onFilter={handleFilter} />
            <ScrollView>
                {filteredUsers.map((user, index) => (
                    <UserCard
                        key={index}
                        user={user}
                        onPress={() => navigation.navigate('UserDetails', { detail: user, isPTApplication: user.isPTApplication })}
                    />
                ))}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 20,
    },
});

export default ViewUserList;
