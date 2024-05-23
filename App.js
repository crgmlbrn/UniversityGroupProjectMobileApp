import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';


import SignUpForm from './src/screens/SignUpForm';
import UserDetailsForm from './src/screens/UserDetailsForm';
import LoginScreen from './src/screens/LoginScreen';
import ViewAccount from './src/screens/ViewAccount';
import AddGoal from './src/screens/AddGoal';
import AdminControls from './src/screens/admin/AdminControls';
import Breakdown from './src/screens/BreakdownScreen';
import ViewGoals from './src/screens/ViewGoals';
import CreateAdminAccount from './src/screens/admin/CreateAdminAccount';
import LogWorkout from './src/screens/LogWorkout';
import PastWorkoutDetail from './src/screens/PastWorkoutDetail';
import PastWorkoutScreen from './src/screens/PastWorkoutScreen';
import UserDetails from './src/screens/admin/UserDetails';
import ViewUserList from './src/screens/admin/ViewUserList';
import TemplateScreen from './src/screens/ViewTemplateScreen'



const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTab() {
  return (
  <Tab.Navigator initialRouteName='Breakdown' screenOptions={{headerShown: false}}>
     <Tab.Screen name="Breakdown" component={Breakdown} />

      <Tab.Screen name="LogWorkout" component={LogWorkout} />

      <Tab.Screen name="FindTemplates" component={TemplateScreen}/>
      
      <Tab.Screen name="ViewAccount" component={ViewAccount} />
  </Tab.Navigator>
  )
}

function App() {
  const admin = false;
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName={admin ? 'AdminControls' : 'MainTab'} screenOptions={{headerShown: false}}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="SignUp" component={SignUpForm} />
        <Stack.Screen name="UserDetailsForm" component={UserDetailsForm}/>
        
        {/*display if user isnt admin*/}
        {!admin && ( 
          <>
          
            <Stack.Screen name="MainTab" component={MainTab} />
            <Stack.Screen name='PastWorkoutScreen' component={PastWorkoutScreen} />
            <Stack.Screen name='PastWorkoutDetails' component={PastWorkoutDetail} />
            <Stack.Screen name="ViewGoals" component={ViewGoals} />
            <Stack.Screen name='AddGoal' component={AddGoal} />
            
          </>
        )}
        
        {/*displays for admin*/}
        {admin && (
          <>
            <Stack.Screen name='AdminControls' component={AdminControls}/>
            <Stack.Screen name='CreateAdminAccount' component={CreateAdminAccount}/>
            <Stack.Screen name='UserDetails' component={UserDetails}/>
            <Stack.Screen name='ViewUserList' component={ViewUserList}/>
            </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;
