/**
 * File: ViewGoalDetails.js
 * Description: This is the ViewGoalDetails.js File, Purpose is to create a screen to 
 * display the goal details component, as well as allow navigation
 * Author: Hal
 */
import { View } from "react-native";
import GoalDetails from "../../../components/breakdown/goals/GoalDetails";

const ViewGoalDetails = ({route, navigation}) =>{
    const {goal} = route.params;
    return(
        <View>
            <GoalDetails goal={goal} navigation={navigation}/>
        </View>
    );
}
export default ViewGoalDetails;