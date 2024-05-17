import React from "react";
import {Text, View} from 'react-native';
import Table from '../components/Table';
import PieChart from "../components/PieChart";
import optstyles from "../styles/BreakdownStyles";

const Breakdown = () => {

    const data  = ['Back Squat', 140, 'Run', 12, 'Bench press', '80-100kg', 65, ['Bench Press', 'Bicep Curl', 'Back Squat', 'Overhead Press', 'Chest Fly'], [10, 8, 6, 4, 2]];

    const [selectedOption, setSelectedOption] = useState('breakdown');
    const handleChange = (option) => {
    setSelectedOption(option);
    };

    return (
        <ScrollView contentContainerStyle={optstyles.scrollContainer}>
        <View style={optstyles.container}>
  
        <View style={optstyles.optionsContainer}>
          <TouchableOpacity
            style={[optstyles.optionButton, selectedOption === 'breakdown' && optstyles.selectedOption]}
            onPress={() => handleChange('breakdown')}>
              <Text style={optstyles.optionText}>This Week</Text>
            </TouchableOpacity>
            <TouchableOpacity
            style={[optstyles.optionButton, selectedOption === 'goals' && optstyles.selectedOption]}
            onPress={() => handleChange('goals')}>
              <Text style={optstyles.optionText}>This Month</Text>
            </TouchableOpacity>
           
        </View>
        <Text style={styles.title}>breakdown</Text>
        {renderPie(data)}
         
        {renderTable(data)}
        
        </View>
      </ScrollView>

    )
};

export default Breakdown;