import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, TextInput, View, Text } from 'react-native';
import styles from "../styles/ChangePasswordStyles";


const TextBox = () => {
  const [OldPassword, setText1] = useState('');
  const [NewPassword, setText2] = useState('');
  const [ConfirmNewPassword, setText3] = useState('');


  return (
<SafeAreaView style={styles.container}>
      <View style={styles.box}>
        <TextInput
          style={styles.input}
          placeholder="Old Password"
          value={OldPassword}
          onChangeText={setText1}
        />
      </View>
      <View style={styles.box}>
        <TextInput
          style={styles.input}
          placeholder="New Password"
          value={NewPassword}
          onChangeText={setText2}
        />
      </View>
      <View style={styles.box}>
        <TextInput
          style={styles.input}
          placeholder="Confirm New Password"
          value={ConfirmNewPassword}
          onChangeText={setText3}
        />
      
      </View>
    </SafeAreaView>
  );
};





export default TextBox;
