import React, {useState, useEffect} from 'react';
import { Text, Image, View, Keyboard } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Import essential screens
import Breakdown from './src/screens/breakdown/BreakdownScreen';
import LogWorkout from './src/screens/logWorkout/LogWorkout';
import TemplateScreen from './src/screens/templates/ViewTemplateScreen';
import ViewAccount from './src/screens/account/ViewAccount';
import TemplateDetails from './src/screens/templates/TemplateDetails';

// Import auth screens
import LoginScreen from './src/screens/auth/LoginScreen';
import SignUpForm from './src/screens/auth/SignUpForm';
import UserDetailsForm from './src/screens/auth/UserDetailsForm';

// Import user-related screens
import PastWorkoutScreen from './src/screens/breakdown/PastWorkoutScreen';
import PastWorkoutDetail from './src/screens/breakdown/PastWorkoutDetail';
import ViewGoals from './src/screens/breakdown/goals/ViewGoals';
import AddGoal from './src/screens/breakdown/goals/AddGoal';
import ChangePassword from './src/screens/account/ChangePasswordForm';
import ChangeUserDetails from './src/screens/account/ChangeUserDetailsForm';
import ViewGoalDetails from './src/screens/breakdown/goals/ViewGoalDetails';

// Import PT-related screens
import PTDetailsForm from './src/screens/account/PTDetailsForm';
import PTDetails from './src/screens/templates/PTDetails';

// Import admin screens
import AdminControls from './src/screens/admin/AdminControls';
import UserDetails from './src/screens/admin/UserDetails';
import ViewUserList from './src/screens/admin/ViewUserList';
import EmailForm from './src/screens/admin/EmailForm';
import ViewPTApplication from './src/screens/admin/ViewPTApplication'



const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();


function BreakdownStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Breakdown" component={Breakdown} />
      <Stack.Screen name="PastWorkoutScreen" component={PastWorkoutScreen} />
      <Stack.Screen name="PastWorkoutDetails" component={PastWorkoutDetail} />
      <Stack.Screen name="ViewGoals" component={ViewGoals} />
      <Stack.Screen name="ViewGoalDetails" component={ViewGoalDetails} />
      <Stack.Screen name="AddGoal" component={AddGoal} />
    </Stack.Navigator>
  );
}

function MainTab({ isKeyboardVisible}) {
  return (
    <Tab.Navigator initialRouteName='Breakdown'
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: { display: isKeyboardVisible ? 'none' : 'flex' },
        tabBarActiveTintColor: 'orange',
        tabBarInactiveTintColor: 'gray',
        tabBarIcon: ({ focused }) => {
          let iconName;

          if (route.name === 'LogWorkout') {
            iconName = require('./src/assests/dumbbell-fitness.png');
          } else if (route.name === 'BreakdownMain') {
            iconName = require('./src/assests/chart-simple.png');
          } else if (route.name === 'FindTemplates') {
            iconName = require('./src/assests/search.png');
          } else if (route.name === 'ViewAccount') {
            iconName = require('./src/assests/user-pen.png');
          }

          return <Image source={iconName} style={{ width: 24, height: 24 }} />;
        },
        tabBarLabel: ({ focused, color }) => (
          <Text style={{ fontWeight: focused ? 'bold' : 'normal', color, fontSize: 12 }}>
            {route.name}
          </Text>
        ),
      })}
    >
      <Tab.Screen name="BreakdownMain" component={BreakdownStack} />
      <Tab.Screen name="LogWorkout" component={LogWorkout} />
      <Tab.Screen name="FindTemplates" component={TemplateScreen} />
      <Tab.Screen name="ViewAccount" component={ViewAccount} />
    </Tab.Navigator>
  );
}

function App() {
  const admin = false;
  console.log('Rendering App, admin:', admin);

  const [isKeyboardVisible, setKeyBoardVisible] = useState(false);

  useEffect(() => {
/*     const KeyboardShowListener = Keyboard.addListener(
      'keyboarddidshow',
      () => {
        setKeyBoardVisible(true);
      }
    );
    const keyboardHideListener = Keyboard.addListener(
      'keyboarddidhide',
      () => {
        setKeyBoardVisible(false);
      }
    ); */
    const showListener = Keyboard.addListener('keyboardDidShow', () => setKeyBoardVisible(true));
    const hideListener = Keyboard.addListener('keyboardDidHide', () => setKeyBoardVisible(false));

    return () => {
      showListener.remove();
      hideListener.remove();
    }
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName={admin ? 'AdminControls' : 'Login'} screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="SignUp" component={SignUpForm} />
        <Stack.Screen name="UserDetailsForm" component={UserDetailsForm} />
        <Stack.Screen name="MainTab" >
        {props => <MainTab {...props} isKeyboardVisible={isKeyboardVisible} />}
        </Stack.Screen>
        <Stack.Screen name="PastWorkoutScreen" component={PastWorkoutScreen} />
        <Stack.Screen name="PastWorkoutDetails" component={PastWorkoutDetail} />
        <Stack.Screen name="ViewGoals" component={ViewGoals} />
        <Stack.Screen name="ViewGoalDetails" component={ViewGoalDetails} />
        <Stack.Screen name="AddGoal" component={AddGoal} />
        <Stack.Screen name="TemplateDetails" component={TemplateDetails} />
        <Stack.Screen name="ChangePassword" component={ChangePassword} />
        <Stack.Screen name="ChangeUserDetails" component={ChangeUserDetails} />
        <Stack.Screen name="PTDetailsForm" component={PTDetailsForm} />
        <Stack.Screen name="PTDetails" component={PTDetails} />
        {admin && (
          <>
            <Stack.Screen name="AdminControls" component={AdminControls} />
            <Stack.Screen name="UserDetails" component={UserDetails} />
            <Stack.Screen name="ViewUserList" component={ViewUserList} />
            <Stack.Screen name="EmailForm" component={EmailForm}/>
            <Stack.Screen name="ViewPTApplication" component={ViewPTApplication}/>
          </>
        )}
      </Stack.Navigator>
      
    </NavigationContainer>
  );
}

export default App;
