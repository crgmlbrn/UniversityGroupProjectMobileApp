import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import styles from '../../styles/PastWorkoutsStyles';

const PastWorkoutCard = ({workout, navigation}) => {
  return (
    <View>
      <TouchableOpacity
        style={styles.card}
        onPress={() =>
          navigation.navigate('PastWorkoutDetails', {workout: workout})
        }>
        <View>
          <Text style={styles.name}>{workout['title']}</Text>
          <Text style={styles.description}>{workout['location']}</Text>
          <Text style={styles.description}>
            {workout['date']}
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default PastWorkoutCard;
