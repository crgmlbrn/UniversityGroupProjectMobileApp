// Made by Didrik
// Purpose: To create a screen for the Change Email function of the App. 
import React, {useState} from "react";
import {Text, View, ScrollView, Button} from 'react-native';
import styles from "../../styles/ChangeUserDetailsStyle"
import ChangeUserDetailsForm from "../components/ChangeUserDetailsForm";


const ChangeUserDetails = ({route, navigation}) => {


    return (
        <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.container}>
        <ChangeUserDetailsForm navigation={navigation} route={route}/>
        </View>
        </ScrollView>
    )
};

export default ChangeUserDetails;
