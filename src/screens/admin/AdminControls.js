// Made by Oliver 
// Purpose: To create a navigation panel for all the other screens
import React from 'react';
import { View, Button, StyleSheet } from 'react-native';

const AdminControls = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Button title="View User List" onPress={() => navigation.navigate('ViewUserList')} />
      <Button title="Add New Admin" onPress={() => navigation.navigate('CreateAdminAccount')} />
      <Button title="Change Password" onPress={() => navigation.navigate('ChangePassword')} />
      <Button title="Send Emails" onPress={() => navigation.navigate('EmailForm')} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
});

export default AdminControls;
