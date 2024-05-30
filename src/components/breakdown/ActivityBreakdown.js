/**
 * File: ActivityBreakdown.js
 * Description: This file contains the Activity Breakdown, to show the components for the weekly breakdown.
 * Author: Harvey
 */


import React from "react";
import {ScrollView, View} from "react-native";
import PieChartComp from "./PieChart";
import Table from "./Table";
import styles from "../../styles/BreakdownStyles";
import BMIScale from "../../components/breakdown/BMI";


const ActivityBreakdown = () => {
    const data  = ['Back Squat', 140, 'Run', 12, 'Bench press', '80-100kg', 65, ['Bench Press', 'Bicep Curl', 'Back Squat', 'Overhead Press', 'Chest Fly'], [10, 7, 6, 5, 1]];

    return (
        <ScrollView contentContainerStyle={styles.scrollContainer}>
        <PieChartComp data={data} />
        <View style={styles.spacing} />
        <BMIScale />
        <View style={styles.spacing} />
        <Table data={data} />
        </ScrollView>
    );
};

export default ActivityBreakdown;
