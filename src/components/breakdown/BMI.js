import React, { useCallback, useState } from "react";
import { Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native'
import { fetchUserDetails, } from '../../services/FirebaseDB';
import auth from '@react-native-firebase/auth';
import styles from '../../styles/ViewAccountStyles';


const BMIScale = () => {
    const [userData, setUserData] = useState(null);
    useFocusEffect(

        useCallback(() => {
            const getUserDetails = async () => {
                try {
                    const currentUser = auth().currentUser;
                    if (currentUser) {
                        const userDetails = await fetchUserDetails(currentUser.uid);
                        setUserData(userDetails);

                    } else {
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


    if (!userData) {
        return (
            <View style={styles.loadingContainer}>
                <Text>Loading...</Text>
            </View>
        );
    }
    const BMI = ((userData.weight) / (userData.height * userData.height) * 10000).toFixed(2);
    let range;
    let indication;

    if (BMI <= 15) {
        range = "You are severely underweight!"
        indication = 'red';
    } else if (BMI <= 18.5) {
        range = "You are underweight.";
        indication = 'amber';
    } else if (BMI <= 25) {
        range = "You are a healthy weight for your height!";
        indication = 'green';
    } else if (BMI <= 30) {
        range = "you are overweight.";
        indication = 'amber';
    } else {
        range = "You are a fat fuck!";
        indication = 'red';
    }
    return (
        <View style={{ borderRadius: 10, borderColor: '#FAC6A0', borderWidth: 1, backgroundColor: indication }}>
            <Text style={{color: '#000'}}>Your BMI is {BMI}</Text>
            <Text style={{color: '#000'}}>{range}</Text>
        </View>
    )
}

export default BMIScale;





