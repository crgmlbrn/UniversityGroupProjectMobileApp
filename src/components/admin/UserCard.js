import React from 'react';
import {View, Text, TouchableOpacity } from 'react-native';
import { userCardStyles } from '../../styles/userCardStyles';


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


const UserCard = ({user, navigation}) => {

  return (
    <TouchableOpacity
      style={userCardStyles.card}
      onPress={() =>
        navigation.navigate('UserDetails', {
          user: user,
          appliedForPT: user['appliedForPT'],
        })
      }>
      <View>
        <Text style={userCardStyles.email}>{user.email}</Text>
        <Text style={userCardStyles.name}>{user.name}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default UserCard;
