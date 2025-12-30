import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { createContext, useEffect, useState } from "react";


const API_KEY = 'AIzaSyDgrJLLnuRwrvvKUpoe8G1Z26gCWugoLCM';
export const userContext = createContext();

function UserProvider({ children }) {

    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true);

    async function register(email, password) {
        try {
            const response = await axios.post(
                `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${API_KEY}`,
                { email, password, returnSecureToken: true }
            )

            const data = response.data;

            setUser({
                email: data.email,
                uid: data.localId,
                token: data.idToken
            });
            return data

        } catch (error) {
            throw Error(error.response?.data?.error?.message || error.message)
        }
    }

    async function signIn(email, password) {
        try {
            const response = await axios.post(
                `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${API_KEY}`,
                { email, password, returnSecureToken: true }
            )

            const data = response.data;

            setUser({
                email: data.email,
                uid: data.localId,
                token: data.idToken
            });
            return data

        } catch (error) {
            throw Error(error.response?.data?.error?.message || error.message)
        }
    }

    async function logout() {
        await AsyncStorage.removeItem("user");
        setUser(null);
    }

    useEffect(() => {
        async function loadUser() {
            const storedUser = await AsyncStorage.getItem("user");
            if (storedUser) {
                setUser(JSON.parse(storedUser));
            }
            setLoading(false);
        }
        loadUser();
    }, []);


    return (
        <userContext.Provider value={{ user, register, signIn, logout,loading }}>
            {children}
        </userContext.Provider>
    )

}
export default UserProvider;