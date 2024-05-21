import React, { useState, useEffect } from 'react';
import { View, Text, Button, Switch, StyleSheet } from 'react-native';
import styles from '../styles/ViewAccountStyles';


// for testing




const ViewAccount = () => {
    // to be integrated after db connection
    // const [userData, setUserData] = useState(null);
    const [newsLetterPref, setnewsLetterPref] = useState(false);
    // const [loading, setLoading] = useState(true);

    

    const handlenewsLetterPrefChange = (value) => {
        setnewsLetterPref(value);
    };

    // test userdata
    const userData = {
        name: "Johnny",
        email: "johnny@gmail.com",
        age: 50,
        height: 155,
        weight: 60
    }

    userData.newsLetter = newsLetterPref;
    //remove block after test

    return (
        <View style={styles.container}>
      <Text style={styles.title}>My Account</Text>
      <View style={styles.dataContainer}>
        <Text style={styles.label}>Email: <Text style={styles.value}>{userData.email}</Text></Text>
        <View style={styles.separator} />
        <Text style={styles.label}>Name: <Text style={styles.value}>{userData.name}</Text></Text>
        <View style={styles.separator} />
        <Text style={styles.label}>Age: <Text style={styles.value}>{userData.age}</Text></Text>
        <View style={styles.separator} />
        <Text style={styles.label}>Height: <Text style={styles.value}>{userData.height}</Text></Text>
        <View style={styles.separator} />
        <Text style={styles.label}>Weight: <Text style={styles.value}>{userData.weight}</Text></Text>
        <View style={styles.separator} />
        <View style={styles.switchContainer}>
          <Text style={styles.label}>Tick to recieve Newsletter via email</Text>
          <Switch
            value={userData.newsLetter}
            onValueChange={handlenewsLetterPrefChange}
          />
        </View>
        <View style={styles.separator} />
        <Button
          title="Change Password"
          // update on press event handler after change password is generated
          onPress={() => {}}
          color="#d97455"
        />
      </View>
    </View>
    );
};



export default ViewAccount;