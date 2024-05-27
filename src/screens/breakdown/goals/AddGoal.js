// Created by Hal 180722370
//Screen to display a form that allows users to input values for a new goal
import { View } from "react-native";
import GoalForm from "../../../components/breakdown/goals/GoalForm";

const AddGoal = ({navigation}) =>{
    return(
        <View>
            <GoalForm navigation={navigation}/>
        </View>
    );
}
export default AddGoal;