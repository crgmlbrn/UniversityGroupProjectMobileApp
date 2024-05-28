import React from "react";
import { View, Text, Alert, TextInput } from "react-native";
import { styles } from '../../styles/TrackingStyles.js';

const CardioExercise = (props) => {

    const handleNotEmpty = (text) => {
      if (text.length === 0) {
        Alert.alert(
          'Validation Error',
          'This field cannot be blank.',
          [{ text: 'OK'}]);
      }
    };

    return (
        <View style={styles.exerciseCard}>
            <View style={styles.name}>
                <Text style={styles.number}>{props.num + 1}</Text>
                <TextInput style={styles.itemName} onChangeText={handleNotEmpty} placeholder={'Enter Exercise Name'} />
                <Text style={styles.minus}>-</Text>
            </View>
            <View style={styles.body}>
                <View style={styles.bodyRow}>
                    <TextInput style={styles.input} onChangeText={props.handleDigitOnly} placeholder={'Distance'} keyboardType="numeric" />
                    <TextInput style={styles.input} onChangeText={props.handleDigitOnly} placeholder={'Time'} keyboardType="numeric" />
                </View>
                <View style={styles.bodyRow}>
                    <TextInput style={styles.input} onChangeText={props.handleDigitOnly} placeholder={'Heart Rate'} keyboardType="numeric" />
                    <TextInput style={styles.input} onChangeText={props.handleDigitOnly} placeholder={'Calories Burnt'} keyboardType="numeric" />
                </View>
            </View>
            
        </View>
    )
}

export default CardioExercise;