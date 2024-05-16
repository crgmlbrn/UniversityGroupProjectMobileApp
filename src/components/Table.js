import React from "react";
import {Text, View, StyleSheet} from "react-native";
//import styles from "../styles/Tablestyle"

const Table = ({heavyLift, heavyLiftWeight, improveLift, improveLiftWeight, longestActivity, longestActivityDist, totalDistance}) => {
    return (
      <View style={[styles.table, {width: 300, height: 150}]}>
        <View style={styles.rowHead}>
          <Text style={styles.cellHead}>Heaviest lift</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.cell}>{heavyLift}</Text>
          <Text style={styles.cell}>{heavyLiftWeight}</Text>
          
        </View>
        <View style={styles.rowHead}>
          <Text style={styles.cellHead}>Longest Activity</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.cell}>{longestActivity}</Text>
          <Text style={styles.cell}>{longestActivityDist}</Text>
          
        </View>
        <View style={styles.rowHead}>
          <Text style={styles.cellHead}>Most Improved Lift</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.cell}>{improveLift}</Text>
          <Text style={styles.cell}>{improveLiftWeight}</Text>
          
        </View>
        <View style={styles.rowHead}>
          <Text style={styles.cellHead}>Total Distance</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.cell}>{totalDistance}</Text>
          
          
        </View>
      </View>
    );
  };
