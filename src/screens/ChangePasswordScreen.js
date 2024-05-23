// Made by Didrik
// Purpose: To create a screen for the Change Password function.
import React, {useState} from "react";
import {Text, View, ScrollView, Button} from 'react-native';
import styles from "../styles/ChangePasswordStyles";
import TextBox from "../components/ChangePasswordComponent";


const ChangePassword = () => {


    return (
        <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.container}>


        <Text style={styles.title}>Change Password</Text>
        <TextBox />
        <Button title= 'Change Password' onPress={() => console.log('Button was pressed!')} />
        </View>
        </ScrollView>


    )
};


export default ChangePassword;
