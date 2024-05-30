/**
 * File: Table.js
 * Description: This is the Table.js File, renders a table with weekly statistics for the user
 * Author: Maulish & Harvey
 */

import React from "react";
import {Text, View} from "react-native";
import styles from "../../styles/TableStyles"

const Table = ({data}) => {
    return (
      <View style={styles.tableContainer}>
      <View style={[styles.table]}>
        
        <View style={styles.row}>
        <Text style={styles.cellHead}>Heaviest lift</Text>
          <Text style={styles.cell}>{data[0]}</Text>
          <Text style={styles.cell}>{data[1]}kg</Text>
          
        </View>
        
        <View style={styles.row}>
          <Text style={styles.cellHead}>Longest Activity</Text>
          <Text style={styles.cell}>{data[2]}</Text>
          <Text style={styles.cell}>{data[3]}km</Text>
          
        </View>
        
        <View style={styles.row}>
          <Text style={styles.cellHead}>Most Improved Lift</Text>
          <Text style={styles.cell}>{data[4]}</Text>
          <Text style={styles.cell}>{data[5]}</Text>
        </View>
        
        <View style={styles.row}>
          <Text style={styles.cellHead}>Total Distance</Text>
          <Text style={styles.cell}>{data[6]}km</Text>
          
          
        </View>
      </View>
      </View>
    );
  };

export default Table;