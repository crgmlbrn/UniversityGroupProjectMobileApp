import React from "react";
import { Text } from "react-native";
import PieChart from 'react-native-pie-chart';

const renderPie = (data) => {
    return (
        <>
    <PieChart 
    widthAndHeight={250} series={data[8]} 
    sliceColor={['#76D7EA', '#4BC7CF', '#29A4AE', '#25E0DE', '#29D7AA']}
    sliceLabels={data[7]} 
    coverRadius={0.15}
    coverFill={'#FFF'}
    />

    <Text style={{ color: '#76D7EA' }}>{data[7][0] + '\n'}</Text>
      <Text style={{ color: '#4BC7CF' }}>{data[7][1] + '\n'}</Text>
      <Text style={{ color: '#29A4AE' }}>{data[7][2] + '\n'}</Text>
      <Text style={{ color: '#25E0DE' }}>{data[7][3] + '\n'}</Text>
      <Text style={{ color: '#29D7AA' }}>{data[7][4] + '\n'}</Text>
      
    

      
    </>
    );
  };

export default renderPie;