// App.js
import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import AdminControls from './src/screens/AdminControls';
import ViewUserList from './src/screens/ViewUserList';
import UserDetails from './src/screens/UserDetails';
import CreateAdminAccount from './src/screens/CreateAdminAccount';

const Stack = createStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="AdminControls">
        <Stack.Screen name="AdminControls" component={AdminControls} />
        <Stack.Screen name="ViewUserList" component={ViewUserList} />
        <Stack.Screen name="UserDetails" component={UserDetails} />
        <Stack.Screen name="CreateAdminAccount" component={CreateAdminAccount} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
