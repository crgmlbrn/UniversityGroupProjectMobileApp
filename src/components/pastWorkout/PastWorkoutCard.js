/**
 * File: PastWorkoutCard.js
 * Description: This is the PastWorkoutCard.js File, purpose is to display a card of a user's past workout. 
 * Author: Ollie, Hal, Maulish
 */

import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from '../../styles/PastWorkoutsStyles';

const PastWorkoutCard = ({ workout, navigation }) => {
  return (
    <View>
      <TouchableOpacity
        style={styles.card}
        // navigate to view details of individual workout
        onPress={() =>
          navigation.navigate('PastWorkoutDetails', { workout: workout })
        }>
        <View style={styles.row}>
          <Text style={styles.name}>{workout['title']}</Text>
          <Text style={styles.date}>{workout['date']}</Text>
        </View>
        <View style={styles.descriptionContainer}>
          <Text style={styles.description}>{workout['description']}</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default PastWorkoutCard;
