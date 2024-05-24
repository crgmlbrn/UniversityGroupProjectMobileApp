import React, { useState } from "react";
import { View, TextInput, StyleSheet } from "react-native";
import { styles } from "../styles/TrackingStyles";

const ScalableTextInput = (props) => {
    const [height, setHeight] = useState(40); // Initial height for the TextInput

    return (
        <View>
            <TextInput
                style={[styles.textInput, { height: Math.max(40, height) }]}
                placeholder={props.placeholder}
                multiline
                onContentSizeChange={(event) => {
                    setHeight(event.nativeEvent.contentSize.height);
                }}
            />
        </View>
    );
};


export default ScalableTextInput;