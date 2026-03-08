import { TextInput, View, Text, Pressable, Alert, StyleSheet } from "react-native";
import { useUser } from "../useContext";
import { useCallback, useState } from "react";
import { auth } from "../firebaseConfig";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useFocusEffect } from "@react-navigation/native";


export default function Register({ navigation }) {
    const { isLogin, setUser, setIsLogin } = useUser();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const handleRegister = async () => {
        if (!email || !password) {
            Alert.alert('Vui lòng nhập đầy đủ thông tin')
        }
        try {
            const register = await createUserWithEmailAndPassword(auth, email, password);
            const user = register.user;
            setUser({
                id: user.id,
                email: user.email,
            });
            setIsLogin(true);
            navigation.navigate('Trang Chủ')
        }
        catch (error) {
            Alert.alert(error.message);
        }
    }
    useFocusEffect(useCallback(() => {
        if (isLogin) {
            navigation.replace('Trang Chủ')
        }
    }, [isLogin, navigation]));
    return (
        <View style={styles.container}>
            <View style={styles.inputContainer}>
                <Text>Email</Text>
                <TextInput placeholder="Nhập email" placeholderTextColor={"#7a7878ff"} style={styles.input} onChangeText={setEmail} />
            </View>
            <View style={styles.inputContainer}>
                <Text>Mật khẩu</Text>
                <TextInput placeholder="Nhập mật khẩu" placeholderTextColor={"#7a7878ff"} style={styles.input} onChangeText={setPassword} />
            </View>
            <Pressable style={styles.button} onPress={handleRegister}>
                <Text style={styles.buttonText}>Đăng ký</Text>
            </Pressable>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        color: 'black',
        marginVertical: 10,
    },
    button: {
        backgroundColor: '#007bff',
        padding: 10,
        borderRadius: 5,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    inputContainer: {
        width: '80%',
    }
})