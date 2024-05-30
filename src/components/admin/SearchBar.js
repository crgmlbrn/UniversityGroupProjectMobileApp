import React, { useState } from 'react';
import { View, TextInput, Text, TouchableOpacity } from 'react-native';
import styles from '../../styles/SearchBarStyles';
import { raisinBlack } from '../../assests/colors';


/**
 * File: SearchBar.js
 * Description: This file contains the SearchBar component, which allows users to search and filter through a list of users.
 * Author: Oliver Wilde
 * 
 * Component: SearchBar
 * @param {function} onSearch - Function to call when search is performed
 * @param {function} onFilter - Function to call when filter is applied
 * @returns {JSX.Element} The rendered SearchBar component
 */

const SearchBar = ({ onSearch, onFilter }) => {
    const [query, setQuery] = useState('');
    const handleSearch = () => {
        onSearch(query);
    };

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
