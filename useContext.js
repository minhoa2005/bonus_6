import { onAuthStateChanged } from "@firebase/auth";
import { createContext, useContext, useEffect, useState } from "react";
import { auth } from "./firebaseConfig";
import { useNavigation } from "@react-navigation/native";

const userContext = createContext();

const UserProvider = ({ children }) => {
    const navigation = useNavigation();
    const [user, setUser] = useState(null);
    const [isLogin, setIsLogin] = useState(false);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const checkLogin = onAuthStateChanged(auth, (user) => {
            if (user) {
                setUser(user);
                setIsLogin(true);
                navigation.navigate('Trang Chủ')
            }
            else {
                setUser(null);
                setIsLogin(false);
            }
        })
        setLoading(false);
        return () => checkLogin();
    }, [])
    return (
        <userContext.Provider value={{ user, setUser, isLogin, setIsLogin, loading, setLoading }}>
            {!loading ? children : null}
        </userContext.Provider>
    )
}

const useUser = () => {
    return useContext(userContext);
}

export { UserProvider, useUser }
