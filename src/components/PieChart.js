import React from "react";
import { Text, View } from "react-native";
import PieChart from 'react-native-pie-chart';

const PieChartComp = ({data}) => {

  if (!data || !Array.isArray(data)) {
    console.error('Invalid data prop: expected an array.');
    return null;
  }

  const series = data[8] || [];
  const labels = data[7] || [];
  const colors = ['#76D7EA', '#4BC7CF', '#29A4AE', '#25E0DE', '#29D7AA'];
    return (
      <View>
        <PieChart 
          widthAndHeight={250} 
          series={series} 
          sliceColor={colors.slice(0, series.length)}
          //sliceLabels={data[7]} 
          coverRadius={0.15}
          coverFill={'#FFF'}
        />

        {labels.map((label, index) => (
            <Text key={index} style={{ color: colors[index % colors.length] }}>
                    {label}
            </Text>
         ))} 
      </View>
    );
  };

export default PieChartComp;