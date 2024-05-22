import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SignUpForm from './src/screens/SignUpForm';
import UserDetailsForm from './src/screens/UserDetailsForm';
import LoginScreen from './src/screens/LoginScreen';
import ViewAccount from './src/screens/ViewAccount';
import AddGoal from './src/screens/AddGoal';
import AdminControls from './src/screens/AdminControls';
import Breakdown from './src/screens/BreakdownScreen';
import ViewGoals from './src/screens/ViewGoals';
import CreateAdminAccount from './src/screens/CreateAdminAccount';
import LogWorkout from './src/screens/LogWorkout';
import PastWorkoutDetail from './src/screens/PastWorkoutDetail';
import PastWorkoutScreen from './src/screens/PastWorkoutScreen';
import UserDetails from './src/screens/UserDetails';
import ViewUserList from './src/screens/ViewUserList';

const Stack = createNativeStackNavigator();

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login" screenOptions={{headerShown: false}}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="SignUp" component={SignUpForm} />
        <Stack.Screen name="UserDetailsForm" component={UserDetailsForm}/>
        <Stack.Screen name="ViewAccount" component={ViewAccount}/>
        <Stack.Screen name="ActivityBreakdown" component={Breakdown}/>
        
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;
