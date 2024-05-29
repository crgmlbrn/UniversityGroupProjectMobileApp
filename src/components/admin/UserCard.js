import React from 'react';
import {View, Text, TouchableOpacity } from 'react-native';
import { userCardStyles } from '../../styles/userCardStyles';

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
