import React, { useState, useEffect } from 'react';
import { View, Text, Button, Switch, StyleSheet } from 'react-native';



// for testing




const ViewAccount = () => {
    // to be integrated after db connection
    // const [userData, setUserData] = useState(null);
    const [newsLetterPref, setnewsLetterPref] = useState(false);
    // const [loading, setLoading] = useState(true);

    

    const handlenewsLetterPrefChange = (value) => {
        setnewsLetterPref(value);
    };


    const userData = {
        name: "Johnny",
        email: "johnny@gmail.com",
        age: 50,
        height: 155,
        weight: 60,
        newsLetter: true
    }

    return (
        <View style={styles.container}>
        <Text>Email: {userData.email}</Text>
        <Text>Name: {userData.name}</Text>
        <Text>Age: {userData.age}</Text>
        <Text>Height: {userData.height}</Text>
        <Text>Weight: {userData.weight}</Text>

        <View style={styles.switchContainer}>
            <Text style={styles.label}>Turn on to receive newsletter via email</Text>
            <Switch
            value={userData.newsLetter}
            onValueChange={handlenewsLetterPrefChange}
            />
        </View>


        <Button
            title="Change Password"
            onPress={() => {<Text>Navigate to change password screen, pending.</Text>}}
        />
        </View>
    );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
  },
  label: {
    margin: 8,
  },
});

export default ViewAccount;