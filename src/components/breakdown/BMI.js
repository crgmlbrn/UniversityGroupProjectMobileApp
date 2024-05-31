/**
 * File: BMI.js
 * Description: This is the BMI.js file, purpose is to calculate and display the BMI of the user. 
 * Author: Harvey
 */

import React, { useCallback, useState } from "react";
import { Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native'
import { fetchUserDetails, } from '../../services/FirebaseDB';
import auth from '@react-native-firebase/auth';
import styles from '../../styles/BreakdownStyles';


const BMIScale = () => {    
    // State to store user data
    const [userData, setUserData] = useState(null);

    // Fetch user details when the component is focused
    useFocusEffect(

        useCallback(() => {
            const getUserDetails = async () => {
                try {
                    const currentUser = auth().currentUser;
                    if (currentUser) {
                        // Fetch user details from the database
                        const userDetails = await fetchUserDetails(currentUser.uid);
                        setUserData(userDetails);
                    } else {
                        // If no user is logged in, set an alert
                        setAlertMessage('No user is logged in currently!');
                        setAlertVisible(true);
                        throw new Error('No user is logged in currently!');
                    }
                } catch (error) {
                    console.log(2);
                    console.error('Error fetching user details:', error);
                }
            };
            getUserDetails();
        }, []));

    // Show a loading message if user data is not yet available
    if (!userData) {
        return (
            <View style={styles.loadingContainer}>
                <Text>Loading...</Text>
            </View>
        );
    }
    // Calculate BMI using weight (kg) and height (cm)
    const BMI = ((userData.weight) / (userData.height * userData.height) * 10000).toFixed(2);

    // Calculate healthy weight for the user's height
    const healthyWeight = ((25 * userData.height *userData.height)/10000).toFixed(0);
    let range;
    let indication;

    // Display depending on BMI result
    if (BMI <= 18.5) {
        range = "You are severely underweight!"
        indication = '#ff6961'; // Red color for underweight
    } else if (BMI <= 20) {
        range = "You are underweight.";
        indication = '#ffb347'; // Orange color for slightly underweight
    } else if (BMI <= 25) {
        range = "You are a healthy weight for your height!";
        indication = '#77dd77'; // Green color for healthy weight
    } else if (BMI <= 30) {
        range = "You are overweight.";
        indication = '#ffb347'; // Orange color for overweight
    } else {
        range = "You are obese!";
        indication = '#ff6961'; // Red color for obese
    }
    return (
        <View style={[styles.BMICard, {backgroundColor: indication}]}>
            <Text style={styles.bmitext}>Your BMI is {BMI}.</Text>
            <Text style={styles.bmitext}>{range}</Text>
        </View>
    )
}

export default BMIScale;
