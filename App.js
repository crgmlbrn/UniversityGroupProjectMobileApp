// App.js

import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SignUpForm from './src/screens/SignUpForm';
import UserDetailsForm from './src/screens/UserDetailsForm';

const Stack = createNativeStackNavigator();

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="SignUp" screenOptions={{headerShown: false}}>
        <Stack.Screen name="SignUp" component={SignUpForm} />
        <Stack.Screen name="UserDetailsForm" component={UserDetailsForm}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;
