import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, TextInput, View, Text } from 'react-native';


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
      <View style={styles.display}>
      </View>
    </SafeAreaView>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  box: {
    width: '100%',
    padding: 16,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    marginBottom: 16,
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    paddingLeft: 8,
    borderRadius: 4,
  },
  display: {
    marginTop: 20,
    padding: 16,
    backgroundColor: '#e0e0e0',
    borderRadius: 8,
  },
  displayText: {
    fontSize: 16,
    color: '#333',
  },
});


export default TextBox;
