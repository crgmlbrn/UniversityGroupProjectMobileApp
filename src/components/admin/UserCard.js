/**
 * File: UserCard.js
 * Description: This file contains the UserCard component, which displays user information in a card format and navigates to user details on press.
 * Author: Oliver Wilde
 * 
 * Component: UserCard
 * @param {object} user - User object containing user information
 * @param {object} navigation - Navigation object to handle navigation between screens
 * @returns {JSX.Element} The rendered UserCard component
 */


import React, {useState} from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';

const UserCard = ({user, navigation}) => {

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        navigation.navigate('UserDetails', {
          user: user,
          appliedForPT: user['appliedForPT'],
        })
      }>
      <View>
        <Text style={styles.email}>{user.email}</Text>
        <Text style={styles.name}>{user.name}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginVertical: 10,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.8,
    shadowRadius: 2,
    elevation: 1,
  },
  email: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'black',
  },
  name: {
    fontSize: 14,
    color: 'black',
  },
  creationTime: {
    fontSize: 12,
    color: 'grey',
  },
  expandedSection: {
    marginTop: 10,
  },
  detailsHeader: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
    color: 'black',
  },
  detail: {
    fontSize: 14,
    marginVertical: 2,
    color: 'black',
  },
  delete: {
    fontSize: 14,
    color: 'red',
    marginTop: 10,
  },
});

export default UserCard;
