// Made by Ollie
// Purpose: To create an admin account that gives privileged access to the app

import React, { useState } from 'react';
import { View, TextInput, Button, Text } from 'react-native';
import styles from '../../styles/CreateAdminAccountStyles';

const CreateAdminAccount = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleCreateAccount = () => {
        // Logic to create admin account
        navigation.navigate('AdminControls');
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Creat Admin Account</Text>
            <TextInput
                style={styles.input}
                placeholder="Enter Email"
                placeholderTextColor='black'
                value={email}
                onChangeText={setEmail}
            />
            <TextInput
                style={styles.input}
                placeholder="Enter Password"
                placeholderTextColor='black'
                value={password}
                onChangeText={setPassword}
                secureTextEntry
            />
            <Button title="Submit" onPress={handleCreateAccount} />
        </View>
    );
};

export default CreateAdminAccount;
