import React, { useCallback, useState } from 'react';
import { View, ScrollView, Text, ActivityIndicator } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import UserCard from '../../components/admin/UserCard';
import SearchBar from '../../components/admin/SearchBar';
import ViewUserListStyles from '../../styles/ViewUserListStyles';
import { fetchUsers } from '../../services/FirebaseAdmin';
import CustomAlert from '../../components/CustomAlert';

const ViewUserList = ({ navigation }) => {
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [users, setUsers] = useState([]);
  const [tempList, setTempList] = useState([]);
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      const handleFetchUsers = async () => {
        try {
          const userList = await fetchUsers();
          setUsers(userList);
          setTempList(userList);
        } catch (error) {
          console.error('Error fetching users:', error);
          setAlertMessage('Failed to fetch users');
          setAlertVisible(true);
        } finally {
          setLoading(false);
        }
      };

      handleFetchUsers();
    }, [])
  );

  const handleSearch = (query) => {
    const searchQuery = query.toLowerCase();
    const filtered = users.filter((user) => {
      const nameExists = user.name ? user.name.toLowerCase().includes(searchQuery) : false;
      const emailExists = user.email ? user.email.toLowerCase().includes(searchQuery) : false;
      return nameExists || emailExists;
    });
    setTempList(filtered);
  };

  const handleFilter = () => {
    const filtered = users.filter((user) => user.appliedForPT === true);
    setTempList(filtered);
  };

  if (loading) {
    return (
      <View style={ViewUserListStyles.loadingContainer}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={ViewUserListStyles.container}>
      <SearchBar onSearch={handleSearch} onFilter={handleFilter} />
      <ScrollView>
        {tempList.length > 0 ? (
          tempList.map((user, index) => (
            <UserCard
              key={index}
              user={user}
              navigation={navigation}
              onPress={() =>
                navigation.navigate('UserDetails', {
                  detail: user,
                  appliedForPT: user.appliedForPT,
                })
              }
            />
          ))
        ) : (
          <Text>No users found</Text>
        )}
        <CustomAlert
          visible={alertVisible}
          message={alertMessage}
          onClose={() => setAlertVisible(false)}
        />
      </ScrollView>
    </View>
  );
};

export default ViewUserList;
