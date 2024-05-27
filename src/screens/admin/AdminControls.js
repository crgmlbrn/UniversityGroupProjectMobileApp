import React from 'react';
import { View, Text, Button } from 'react-native';
import styles from '../../styles/AdminControlsStyles';

const AdminControls = ({ navigation, admin }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Admin Dashboard</Text>
      <View style={styles.infoContainer}>
        <Text style={styles.label}>Name:</Text>
        <Text style={styles.value}>{}</Text>
      </View>
      <View style={styles.infoContainer}>
        <Text style={styles.label}>Email:</Text>
        <Text style={styles.value}>{}</Text>
      </View>
      <View style={styles.infoContainer}>
        <Text style={styles.label}>Role:</Text>
        <Text style={styles.value}>{}</Text>
      </View>
      <View style={styles.buttonContainer}>
        <View style={styles.button}>
          <Button title="View User List" onPress={() => navigation.navigate('ViewUserList')} />
        </View>
        <View style={styles.button}>
          <Button title="Add New Admin" onPress={() => navigation.navigate('CreateAdminAccount')} />
        </View>
        <View style={styles.button}>
          <Button title="Change Password" onPress={() => navigation.navigate('ChangePassword')} />
        </View>
        <View style={styles.button}>
          <Button title="Send Emails" onPress={() => navigation.navigate('EmailForm')} />
        </View>
      </View>
    </View>
  );
};

export default AdminControls;
