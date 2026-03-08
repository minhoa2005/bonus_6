import React, { useCallback, useEffectEvent, useState } from 'react'
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import { auth, db } from '../firebaseConfig';
import { setDoc, doc, getDoc } from 'firebase/firestore';
import { updateEmail, updatePassword } from 'firebase/auth';
import { useFocusEffect } from '@react-navigation/native';

export default function Profile({ navigation }) {
    const user = auth.currentUser
    const [phone, setPhone] = useState('');
    const [address, setAddress] = useState('');
    const [password, setPassword] = useState('');
    const [email, setEmail] = useState('');

    const handleSaveInfor = async () => {
        try {
            await setDoc(doc(db, "User", user.uid), {
                phone,
                address
            }, { merge: true });
            Alert.alert("Đã Cập Nhật");
        } catch (error) {
            Alert.alert(String(error));
        }
    }

    const getUserData = useEffectEvent(async () => {
        try {
            const ref = doc(db, "User", user.uid);
            const data = await getDoc(ref);
            if (data.exists()) {
                setPhone(data.data().phone || '');
                setEmail(data.data().email || user.email || '');
                setAddress(data.data().address || '');
            }
        } catch (error) {
            console.log(error);
        }
    });

    const handleUpdateCredential = async () => {
        try {
            if (email) {
                await updateEmail(user, email);
            }
            if (password) {
                await updatePassword(user, password);
            }
            Alert.alert("Đã Cập Nhật");
        } catch (error) {
            Alert.alert(String(error));
        }
    }

    useFocusEffect(useCallback(() => {
        getUserData();
    }, [user]));

    return (
        <View style={styles.container}>
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Cập nhật thông tin bảo mật</Text>
                <View style={styles.inputContainer}>
                    <Text style={styles.label}>Email</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Nhập email mới"
                        placeholderTextColor="#7a7878"
                        value={email}
                        onChangeText={setEmail}
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />
                </View>
                <View style={styles.inputContainer}>
                    <Text style={styles.label}>Mật khẩu</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Nhập mật khẩu mới"
                        placeholderTextColor="#7a7878"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                    />
                </View>
                <View style={styles.buttonRow}>
                    <Pressable style={styles.button} onPress={handleUpdateCredential}>
                        <Text style={styles.buttonText}>Lưu</Text>
                    </Pressable>
                    <Pressable style={[styles.button, styles.cancelButton]} onPress={() => { setEmail(''); setPassword(''); }}>
                        <Text style={styles.buttonText}>Hủy</Text>
                    </Pressable>
                </View>
            </View>
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Cập nhật thông tin cá nhân</Text>
                <View style={styles.inputContainer}>
                    <Text style={styles.label}>Số Điện Thoại</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Nhập số điện thoại"
                        placeholderTextColor="#7a7878"
                        value={phone}
                        onChangeText={setPhone}
                        keyboardType="phone-pad"
                    />
                </View>
                <View style={styles.inputContainer}>
                    <Text style={styles.label}>Địa Chỉ</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Nhập địa chỉ"
                        placeholderTextColor="#7a7878"
                        value={address}
                        onChangeText={setAddress}
                    />
                </View>
                <View style={styles.buttonRow}>
                    <Pressable style={styles.button} onPress={handleSaveInfor}>
                        <Text style={styles.buttonText}>Lưu</Text>
                    </Pressable>
                    <Pressable style={[styles.button, styles.cancelButton]} onPress={() => { setPhone(''); setAddress(''); }}>
                        <Text style={styles.buttonText}>Hủy</Text>
                    </Pressable>
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 20,
        paddingVertical: 20,
    },
    section: {
        width: '80%',
        gap: 4,
    },
    sectionTitle: {
        fontWeight: 'bold',
        fontSize: 16,
        marginBottom: 8,
    },
    inputContainer: {
        width: '100%',
    },
    label: {
        marginBottom: 2,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        marginVertical: 6,
        color: 'black',
        borderRadius: 4,
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 10,
        marginTop: 8,
    },
    button: {
        backgroundColor: '#007bff',
        padding: 10,
        borderRadius: 5,
        alignItems: 'center',
        minWidth: 80,
    },
    cancelButton: {
        backgroundColor: '#6c757d',
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
})
