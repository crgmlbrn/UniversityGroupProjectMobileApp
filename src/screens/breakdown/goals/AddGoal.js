/**
 * File: AddGoal.js
 * Description: This is the AddGoal.js File, purpose is to create a screen to 
 * display a form that allows users to input values for a new goal
 * Author: Hal
 */

import { View } from "react-native";
import GoalForm from "../../../components/breakdown/goals/GoalForm";

const AddGoal = ({navigation}) =>{
    return(
        < GoalForm navigation={navigation}/>
    );
}
export default AddGoal;