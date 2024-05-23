// Made by Didrik
// Purpose: To create a screen for the Change Email function of the App. 
import React, {useState} from "react";
import {Text, View, ScrollView, Button} from 'react-native';
import styles from "../styles/ChangeEmailStyles"
import ChangeEmailComponent from "../components/ChangeEmailComponent";


const ChangeEmail = () => {


    return (
        <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.container}>
        <ChangeEmailComponent />
        </View>
        </ScrollView>
    )
};

export default ChangeEmail;
