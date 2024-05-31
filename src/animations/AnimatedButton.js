/**
 * File: AnimatedButton.js
 * Description: This is the AniamatedButton.js File, Purpose is to create an animation for the buttons in
 * the app. 
 * Author: Ollie
 */

import React, { useRef, useEffect } from 'react';
import { TouchableOpacity } from 'react-native';
import * as Animatable from 'react-native-animatable';

const AnimatedButton = ({ children, onPress, style, containerStyle, pressInScale = 0.75, pressInDuration = 75, pressOutDuration = 65 }) => {
    const animatableRef = useRef(null);

    const handlePressIn = () => {
        if (animatableRef.current) {
            animatableRef.current.transitionTo({ transform: [{ scale: pressInScale }] }, pressInDuration, 'ease-in');
        }
    };

    const handlePressOut = () => {
        if (animatableRef.current) {
            animatableRef.current.transitionTo({ transform: [{ scale: 1 }] }, pressOutDuration, 'ease-in');
        }
        onPress();
    };

    return (
        <Animatable.View
            ref={animatableRef}
            style={containerStyle}
        >
            <TouchableOpacity
                style={style}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                activeOpacity={1} 
            >
                {children}
            </TouchableOpacity>
        </Animatable.View>
    );
};

export default AnimatedButton;
