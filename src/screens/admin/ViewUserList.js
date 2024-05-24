import React, {useState} from 'react';
import {View, ScrollView, Text} from 'react-native';
import UserCard from '../../components/admin/UserCard';
import SearchBar from '../../components/admin/SearchBar';
import ViewUserListStyles from '../../styles/ViewUserListStyles';
import { fetchUsers } from '../../services/FirebaseAdmin';
import CustomAlert from '../../components/CustomAlert';


// const users = [
//   {
//     email: 'user1@example.com',
//     name: 'User One',
//     creationTime: '2023-01-01',
//     isPTApplication: true,
//   },
//   {
//     email: 'user2@example.com',
//     name: 'User Two',
//     creationTime: '2023-02-01',
//     isPTApplication: false,
//   },
//   {
//     email: 'user3@example.com',
//     name: 'User Three',
//     creationTime: '2023-03-01',
//     isPTApplication: true, // New user who applied for PT
//   },
//   // Add more users here
// ];

const ViewUserList = ({navigation}) => {
  const [filteredUsers, setFilteredUsers] = useState(users);
  const [users, setUsers] = useState([]);
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');


  const handleSearch = query => {
    const filtered = users.filter(
      user =>
        user.email.includes(query) ||
        user.name.includes(query) ||
        user.creationTime.includes(query),
    );
    setFilteredUsers(filtered);
  };

  const handleFilter = () => {
    const filtered = users.filter(user => user.isPTApplication);
    setFilteredUsers(filtered);
  };

  const handleFetchUsers = async () => {
    try {
      const userList = await fetchUsers();
      setUsers(userList);
      
    } catch (error) {
      console.error('Error fetching users:', error);
      setAlertMessage('Failed to fetch users');
      setAlertVisible(true);
    }
  };

  return (
    <View style={ViewUserListStyles.container}>
      <SearchBar onSearch={handleFetchUsers} onFilter={handleFilter} />
      <ScrollView>
        {/* {filteredUsers.map((user, index) => (
          <UserCard
            key={index}
            user={user}
            onPress={() =>
              navigation.navigate('UserDetails', {
                detail: user,
                isPTApplication: user.isPTApplication,
              })
            }
          />
        ))} */}
        {users.length > 0 ? (
        users.map((user, index) => (
          <UserCard key={index} user={user}/>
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
