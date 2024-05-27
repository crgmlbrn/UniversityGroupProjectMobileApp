// Created by Hal 180722370
//Screen to display the goal details component, as well as allow navigation
import { View } from "react-native";
import GoalDetails from "../../../components/breakdown/goals/GoalDetails";

const ViewGoalDetails = ({route}) =>{
    const {goal} = route.params;
    return(
        <View>
            <GoalDetails goal={goal}/>
        </View>
    );
}
export default ViewGoalDetails;