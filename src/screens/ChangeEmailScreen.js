import React, {useState} from "react";
import {Text, View, ScrollView, Button} from 'react-native';
import styles from "../styles/ChangeEmailStyles"
import ChangeEmailComponent from "../components/ChangeEmailComponent";


const ChangeEmail = () => {


    return (
        <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.container}>

        <Text style={styles.title}>Change User Details</Text>
        <ChangeEmailComponent />
        </View>
        </ScrollView>
    )
};

export default ChangeEmail;
