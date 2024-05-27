import React, {useCallback , useState} from 'react';
import {View, ScrollView, Text} from 'react-native';
import {useFocusEffect} from '@react-navigation/native'
import UserCard from '../../components/admin/UserCard';
import SearchBar from '../../components/admin/SearchBar';
import ViewUserListStyles from '../../styles/ViewUserListStyles';
import { fetchUsers } from '../../services/FirebaseAdmin';
import CustomAlert from '../../components/CustomAlert';

const ViewUserList = ({navigation}) => {
  const [filteredUsers, setFilteredUsers] = useState(users);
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
  

  const handleSearch = query => {
    const searchQuery = query.toLowerCase();
    const filtered = users.filter(user =>
      user['name'].toLowerCase().includes(searchQuery)
    );
    setTempList(filtered);
  };

  const handleFilter = () => {
    console.log("PT BUTTON HANDLER ACTIVATED")
    const filtered = users.filter(user => user['appliedForPT'] === true);
    setTempList(filtered);
    console.log(tempList);
  };

  if (loading) {
    return (
      <View>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={ViewUserListStyles.container}>
      <SearchBar onSearch={handleSearch} onFilter={handleFilter} />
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
        {tempList.length > 0 ? (
        tempList.map((user, index) => (
          <UserCard key={index} user={user} navigation={navigation} onPress={() =>
            navigation.navigate('UserDetails', {
              detail: user,
              appliedForPT: user['appliedForPT'],
            })
          }/>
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
