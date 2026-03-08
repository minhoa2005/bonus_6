import React, { useEffect } from 'react'
import { Button, View } from 'react-native'
import { useUser } from '../useContext'

export default function Home({ navigation }) {
    const { isLogin } = useUser();
    useEffect(() => {
        if (!isLogin) {
            navigation.navigate("Đăng Nhập")
        }
    }, [isLogin, navigation])
    return (
        <View>
            <Button title='Chỉnh sửa hồ sơ' onPress={() => navigation.navigate('Thông Tin Cá Nhân')} />
        </View>
    )
}
