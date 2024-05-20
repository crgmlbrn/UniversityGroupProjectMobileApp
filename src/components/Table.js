import React from "react";
import {Text, View, StyleSheet} from "react-native";
import styles from "../styles/TableStyles"

const Table = ({data}) => {
    return (
      <View style={[styles.table, {width: 300, height: 150}]}>
        <View style={styles.rowHead}>
          <Text style={styles.cellHead}>Heaviest lift</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.cell}>{data[0]}</Text>
          <Text style={styles.cell}>{data[1]}</Text>
          
        </View>
        
        <View style={styles.row}>
          <Text style={styles.cellHead}>Longest Activity</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.cell}>{data[2]}</Text>
          <Text style={styles.cell}>{data[3]}</Text>
          
        </View>
        <View style={styles.rowHead}>
          <Text style={styles.cellHead}>Most Improved Lift</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.cell}>{data[4]}</Text>
          <Text style={styles.cell}>{data[5]}</Text>
          
        </View>
        <View style={styles.rowHead}>
          <Text style={styles.cellHead}>Total Distance</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.cell}>{data[6]}</Text>
          
          
        </View>
      </View>
    );
  };

export default Table;