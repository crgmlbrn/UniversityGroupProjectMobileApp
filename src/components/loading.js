/**
 * File: loading.js
 * Description: This is the loading.js File, purpose is to create a loading screen to be displayed in the app. 
 * Author: Craig
 */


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