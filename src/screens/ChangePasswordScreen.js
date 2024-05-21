import React, {useState} from "react";
import {Text, View, ScrollView, Button} from 'react-native';
import styles from "../components/CangePasswordComponent"
import TextBox from "../components/CangePasswordComponent";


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
