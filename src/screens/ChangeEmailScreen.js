import React, {useState} from "react";
import {Text, View, ScrollView, Button} from 'react-native';
import styles from "../styles/BreakdownStyles";
import ChangeEmail from "../components/ChangeEmail";


const ChangeEmail = () => {


    return (
        <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.container}>


        <Text style={styles.title}>Change Email</Text>
        <ChangeEmail />
        </View>
       
        </ScrollView>


    )
};


export default ChangePassword;
