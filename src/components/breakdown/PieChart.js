/**
 * File: PieChart.js
 * Description: This is the PieChart.js File, purpose is to create and display the PieChart in the app. 
 * Author: Harvey & Craig
 */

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
  const colors = ['#FEA557', '#FEBD79', '#FFD59A', '#FFEDBC', '#FFFADB'];
    return (
      <View style={{marginBottom: 0}}>
        <PieChart 
          widthAndHeight={300} 
          series={series} 
          sliceColor={colors.slice(0, series.length)}
          //sliceLabels={data[7]} 
          coverRadius={0.15}
          coverFill={'#F5E6E8'}
        />

      <View style={{}}>
        {labels.map((label, index) => (
          <View key={index} style={{ flexDirection: 'row', alignItems: 'center', }}>
            <Text style={{ color: colors[index % colors.length], fontSize: 60, marginBottom: -50 }}>•</Text>
            <Text style={{color: '#302829', marginBottom: -50 }}>{label}</Text>
          </View>
        ))} 
        </View>
      </View>
    );
  };

export default PieChartComp;