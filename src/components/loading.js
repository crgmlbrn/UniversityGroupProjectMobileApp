import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { sandyBrown } from '../assests/colors.js';

const Loading = () => {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={sandyBrown} />
    </View>
  );
};

export default Loading