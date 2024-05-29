import React from 'react';
import { View, ActivityIndicator } from 'react-native';
import { sandyBrown } from '../assests/colors.js';
import { loadingStyles } from '../styles/loadingStyles.js';

const Loading = () => {
  return (
    <View style={loadingStyles.loadingPage}>
      <ActivityIndicator size="large" color={sandyBrown} />
    </View>
  );
};

export default Loading