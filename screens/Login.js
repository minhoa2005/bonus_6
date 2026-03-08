import { TextInput, View, Text, Pressable, StyleSheet, Alert } from "react-native";
import { useUser } from "../useContext";
import { useCallback, useEffect, useState } from "react"
import { useFocusEffect } from "@react-navigation/native";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebaseConfig";


export default function Login({ navigation }) {
    console.log('Login')
    const { isLogin } = useUser();
    const [email, setEmail] = useState();
    const [password, setPassword] = useState();
    const handleLogin = async () => {
        try {
            const response = signInWithEmailAndPassword(auth, email, password)
        }
        catch (error) {
            Alert.alert(error)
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
            <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 10 }}>
                <Pressable style={styles.button} onPress={handleLogin}>
                    <Text style={styles.buttonText}>Đăng Nhập</Text>
                </Pressable>
                <Pressable style={styles.button} onPress={() => navigation.navigate('Đăng Ký')}>
                    <Text style={styles.buttonText}>Đăng ký</Text>
                </Pressable>
            </View>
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
        marginVertical: 10,
        color: 'black',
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
