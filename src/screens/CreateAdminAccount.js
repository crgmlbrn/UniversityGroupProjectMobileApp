// Made by Ollie
// Purpose: To create an admin account that gives privileged access to the app

import React, { useState } from 'react';
import { View, TextInput, Button } from 'react-native';
import styles from '../styles/CreateAdminAccountStyles';

const CreateAdminAccount = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleCreateAccount = () => {
        // Logic to create admin account
        navigation.navigate('AdminControls');
    };

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                placeholder="Enter Email"
                value={email}
                onChangeText={setEmail}
            />
            <TextInput
                style={styles.input}
                placeholder="Enter Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
            />
            <Button title="Submit" onPress={handleCreateAccount} />
        </View>
    );
};

export default CreateAdminAccount;
