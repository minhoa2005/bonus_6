import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Pressable } from 'react-native';
import { UserProvider, useUser } from './useContext';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from './screens/Home';
import Login from './screens/Login';
import Register from './screens/Register';
import Profile from './screens/Profile';
import { signOut } from 'firebase/auth';
import { auth } from './firebaseConfig';

const Stack = createNativeStackNavigator();

export default function App() {
  const handleLogout = () => {
    signOut(auth);
  }
  return (
    <NavigationContainer >
      <UserProvider>
        <Stack.Navigator screenOptions={{
          headerRight: () => {
            return (
              <Pressable style={styles.logoutButton} onPress={() => handleLogout()}>
                <Text style={styles.logoutButtonText}>Đăng xuất</Text>
              </Pressable>
            )
          }
        }}>
          <Stack.Screen name='Đăng Nhập' component={Login} />
          <Stack.Screen name='Đăng Ký' component={Register} />
          <Stack.Screen name='Trang Chủ' component={Home} />
          <Stack.Screen name='Thông Tin Cá Nhân' component={Profile} />
        </Stack.Navigator>
      </UserProvider>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutButton: {
    backgroundColor: '#007bff',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  logoutButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  }
});
