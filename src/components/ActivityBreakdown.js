import React from "react";
import {View} from "react-native";
import PieChartComp from "./PieChart";
import Table from "./Table";
import styles from "../styles/BreakdownStyles";


const ActivityBreakdown = () => {
    const data  = ['Back Squat', 140, 'Run', 12, 'Bench press', '80-100kg', 65, ['Bench Press', 'Bicep Curl', 'Back Squat', 'Overhead Press', 'Chest Fly'], [10, 8, 6, 4, 2]];

    return (
        <>
        <PieChartComp data={data} />
        <View style={styles.spacing} /> 
         
        <Table data={data} />
        <View style={styles.spacing} /> 
        </>
    );
};

export default ActivityBreakdown;
