import React, {useState, useEffect} from 'react';
import {Text, Image, View, Keyboard} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import auth from '@react-native-firebase/auth';
import {fetchUserDetails} from './src/services/FirebaseDB';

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
import PTApplicationScreen from './src/screens/admin/ViewPTApplication';

// Import admin screens
import AdminControls from './src/screens/admin/AdminControls';
import UserDetails from './src/screens/admin/UserDetails';
import ViewUserList from './src/screens/admin/ViewUserList';
import EmailForm from './src/screens/admin/EmailForm';
import ViewPTApplication from './src/screens/admin/ViewPTApplication';

import Loading from './src/components/loading';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function BreakdownStack() {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="Breakdown" component={Breakdown} />
      <Stack.Screen name="PastWorkoutScreen" component={PastWorkoutScreen} />
      <Stack.Screen name="PastWorkoutDetails" component={PastWorkoutDetail} />
      <Stack.Screen name="ViewGoals" component={ViewGoals} />
      <Stack.Screen name="ViewGoalDetails" component={ViewGoalDetails} />
      <Stack.Screen name="AddGoal" component={AddGoal} />
    </Stack.Navigator>
  );
}

function MainTab({isKeyboardVisible}) {
  return (
    <Tab.Navigator
      initialRouteName="Breakdown"
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarStyle: {display: isKeyboardVisible ? 'none' : 'flex'},
        tabBarActiveTintColor: 'orange',
        tabBarInactiveTintColor: 'gray',
        tabBarIcon: ({focused}) => {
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

          return <Image source={iconName} style={{width: 24, height: 24}} />;
        },
        tabBarLabel: ({focused, color}) => (
          <Text
            style={{
              fontWeight: focused ? 'bold' : 'normal',
              color,
              fontSize: 12,
            }}>
            {route.name}
          </Text>
        ),
      })}>
      <Tab.Screen
        name="BreakdownMain"
        component={BreakdownStack}
        options={{title: 'Breakdown'}}
      />
      <Tab.Screen
        name="LogWorkout"
        component={LogWorkout}
        options={{title: 'Log Workout'}}
      />
      <Tab.Screen
        name="FindTemplates"
        component={TemplateScreen}
        options={{title: 'Find Templates'}}
      />
      <Tab.Screen
        name="ViewAccount"
        component={ViewAccount}
        options={{title: 'View Account'}}
      />
    </Tab.Navigator>
  );
}

function AdminStack() {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="AdminControls" component={AdminControls} />
      <Stack.Screen name="UserDetails" component={UserDetails} />
      <Stack.Screen name="ViewUserList" component={ViewUserList} />
      <Stack.Screen name="EmailForm" component={EmailForm} />
      <Stack.Screen name="ViewPTApplication" component={ViewPTApplication} />
    </Stack.Navigator>
  );
}

function App() {
  // const admin = false;
  // console.log('Rendering App, admin:', admin);

  const [isKeyboardVisible, setKeyBoardVisible] = useState(false);
  const [initialRoute, setInitialRoute] = useState('');

  useEffect(() => {
    const showListener = Keyboard.addListener('keyboardDidShow', () =>
      setKeyBoardVisible(true),
    );
    const hideListener = Keyboard.addListener('keyboardDidHide', () =>
      setKeyBoardVisible(false),
    );

    const checkUser = async () => {
      const currentUser = auth().currentUser;
      console.log('CHECK FOR USER IF EXISTS');
      if (currentUser) {
        console.log('CHECKED IF A USER IS AUTHENTICATED: ', currentUser.email);
        const userDetails = await fetchUserDetails(currentUser.uid);
        if (userDetails.role === 'admin') {
          setInitialRoute('AdminStack');
        } else if (userDetails.role === 'user' || 'PT') {
          setInitialRoute('MainTab');
        }
      } else {
        setInitialRoute('Login');
      }
    };

    checkUser();

    return () => {
      showListener.remove();
      hideListener.remove();
    };
  }, []);

  if(initialRoute === ""){
    return (
      <Loading/>
    )
  }

  return (
    <NavigationContainer>
      {console.log('Initial route: ', initialRoute)}
      <Stack.Navigator
        initialRouteName={String(initialRoute)}
        screenOptions={{headerShown: false}}>
        <Stack.Screen name="SignUp" component={SignUpForm} />
        <Stack.Screen name="Login" component={LoginScreen} />

        <Stack.Screen name="UserDetailsForm" component={UserDetailsForm} />
        <Stack.Screen name="MainTab" component={MainTab} isKeyboardVisible={isKeyboardVisible}/>
          {/* {props => (
            <MainTab {...props} isKeyboardVisible={isKeyboardVisible} />
          )}
        </Stack.Screen> */}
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
        <Stack.Screen name="AdminStack" component={AdminStack} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;
