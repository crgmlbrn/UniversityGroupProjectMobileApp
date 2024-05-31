import React, { useState } from 'react';
import { View, TextInput, Text, TouchableOpacity } from 'react-native';
import styles from '../../styles/SearchBarStyles';
import { raisinBlack } from '../../assests/colors';


/**
 * File: SearchBar.js
 * Description: This file contains the SearchBar component, which allows users to search and filter through a list of users.
 * Author: Oliver Wilde
 */

const SearchBar = ({ onSearch, onFilter }) => {
    // State to store the search query
    const [query, setQuery] = useState('');

    // Function to handle search action
    const handleSearch = () => {
        onSearch(query);
    };

    // Function to handle filter action
    const handleFilter = () => {
        onFilter();
    };

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                placeholder="Search users..."
                value={query}
                onChangeText={setQuery}
                placeholderTextColor={raisinBlack}
            />
            <View style={styles.buttonContainer}>
                <TouchableOpacity style={styles.button} onPress={handleSearch}>
                    <Text style={styles.buttonText}>Search</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.button} onPress={handleFilter}>
                    <Text style={styles.buttonText}>Filter PT</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

export default SearchBar;
