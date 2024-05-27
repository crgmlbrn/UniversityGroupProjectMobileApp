import React, { useState } from 'react';
import { View, TextInput, Button } from 'react-native';
import styles from '../../styles/SearchBarStyles';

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
                placeholderTextColor="black"
            />
            <View style={styles.buttonContainer}>
                <View style={styles.button}>
                    <Button title="Search" onPress={handleSearch} />
                </View>
                <View style={styles.button}>
                    <Button title="Filter PT " onPress={handleFilter} />
                </View>
            </View>
        </View>
    );
};

export default SearchBar;
