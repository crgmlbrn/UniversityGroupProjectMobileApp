import React, { useState } from "react";
import { View, Text, TextInput, Alert, TouchableOpacity } from "react-native";
import { styles } from '../../styles/TrackingStyles.js';



const ResistanceExercise = (props) => {
    const [weightItems, setWeightItems] = useState([]);
    const [repsItems, setRepsItems] = useState([]);

    const handleNotEmpty = (text) => {
      if (text.length === 0) {
        Alert.alert(
          'Validation Error',
          'This field cannot be blank.',
          [{ text: 'OK'}]);
      }
    };

    const handleAddSet = () => {
        let index = weightItems.length
        index += 1
        if (index<=3){
        let string = 'Weight ' + index
        setWeightItems([...weightItems, string])
        string = 'Reps ' + index
        setRepsItems([...repsItems, string])
        }
    }
    const handleRemoveSet = () => {
        weightItems.pop();
        let weightCopy=[...weightItems]
        setWeightItems(weightCopy)

        repsItems.pop();
        let repsCopy=[...repsItems]
        setRepsItems(repsCopy)
      }

    return (
        <View style={styles.exerciseCard}>
            <View style={styles.name}>
                <Text style={styles.number}>{props.num+1}</Text>
                <TextInput style={styles.itemName} onChangeText={handleNotEmpty} placeholder={'Resistance Exercise Name'} />
                <Text style={styles.minus}>-</Text>
            </View>
            <View style={styles.body}>
                <View style={styles.bodyRow}>
                    <TouchableOpacity onPress={handleAddSet} style={styles.setButton}>
                        <Text style={styles.buttonLabel}>+</Text>
                    </TouchableOpacity>
                        {
                            weightItems.map((inputText, index) => {
                                return <TextInput style={styles.input} onChangeText={props.handleDigitOnly} key={index} placeholder={inputText} keyboardType="numeric" />
                            })
                        }
                </View>
                <View style={styles.bodyRow}>
                    <TouchableOpacity onPress={handleRemoveSet} style={styles.setButton}>
                        <Text style={styles.buttonLabel}>-</Text>
                    </TouchableOpacity>
                        {
                            repsItems.map((inputText, index) => {
                                return <TextInput style={styles.input} onChangeText={props.handleDigitOnly} key={index} placeholder={inputText} keyboardType="numeric" />
                            })
                        }
                </View>
            </View>
            
        </View>
    )
}

export default ResistanceExercise;