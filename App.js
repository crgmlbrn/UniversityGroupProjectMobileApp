import * as React from 'react';
import {Text, View} from 'react-native'
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import BreakdownScreen from './src/screens/BreakdownScreen';
import PastWorkoutScreen from './src/screens/PastWorkoutScreen';

const Stack = createNativeStackNavigator();

const App = () => {
  return (
    
      <NavigationContainer >
        <Stack.Navigator initialRouteName='Breakdown'>
          <Stack.Screen name='Breakdown' component={BreakdownScreen}/>
          <Stack.Screen name='PastWorkouts' component={PastWorkoutScreen}/>
        </Stack.Navigator>

      </NavigationContainer>
  );
};



export default App;