/**
 * File: UserDetails.js
 * Description: This is the UserDetails.js File, purpose is to display the user details to the admin AND if the user is a PT
 * or has applied to be a PT.  
 * Author: Maulish
 */

import React, { useState, useEffect } from 'react';
import { View, Text, Button, ScrollView } from 'react-native';
import styles from '../../styles/UserDetailsStyles';

const UserDetails = ({ route, navigation }) => {
    const { user } = route.params;

    const [viewPTDetails, setViewPTDetails] = useState(false);
    const [viewPTApplication, setViewPTApplication] = useState(false);


    // set dynamic render for PT details or View application status
    useEffect(() => {
        setViewPTDetails(user.role === 'PT');
        setViewPTApplication(user.appliedForPT === true);
    }, []);


    // if user role is PT
    const renderPTDetails = () => {
        if (viewPTDetails) {
            return (
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>PT Details</Text>
                    <Text style={styles.cardContent}>{`PT Description: ${user.description}`}</Text>
                    <Text style={styles.cardContent}>{`PT Speciality: ${user.speciality}`}</Text>
                    <Text style={styles.cardContent}>{`PT Location: ${user.location}`}</Text>
                </View>
            );
        }
    };


    // if user has applied to becom PT
    const renderPTApplication = () => {
        if (viewPTApplication) {
            return (
                <View style={styles.buttonContainer}>
                    <Button
                        title="View PT Application"
                        onPress={() => navigation.navigate('ViewPTApplication', { user })}
                        color="#FFA500"
                    />
                </View>
            );
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.innerContainer}>
                <Text style={styles.title}>User Details</Text>
                <View style={styles.separator} />
                <View style={styles.card}>
                    <Text style={styles.cardContent}>{`Email: ${user.email}`}</Text>
                    <Text style={styles.cardContent}>{`Name: ${user.name}`}</Text>
                    <Text style={styles.cardContent}>{`Height: ${user.height}`}</Text>
                    <Text style={styles.cardContent}>{`Weight: ${user.weight}`}</Text>
                    {renderPTDetails()}
                    {renderPTApplication()}
                </View>
            </View>
        </ScrollView>
    );
};

export default UserDetails;
