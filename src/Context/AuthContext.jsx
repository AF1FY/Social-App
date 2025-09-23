import React, { createContext, useEffect, useState } from 'react'
import { getUserData } from '../Pages/Login/Login';
export const authContext = createContext();
const AuthContextProvider = ({ children }) => {
    const [token, setToken] = useState(null);
    const [username, setUsername] = useState(null);
    const [user, setUser] = useState(null);
    const [currentPost, setCurrentPost] = useState(null)
    const updateCurrentPost = (x) => {
        setCurrentPost(x);
    }
    const updateUser = (x) => {
        setUser(x);
    }
    const updateUsername = (name) => {
        setUsername(name);
    }
    const updateToken = (x) => {
        setToken(x);
    }

    //*Onmount
    useEffect(() => {
        setToken(localStorage.getItem('token'))
    }, [])
    //* When token changes
    useEffect(() => {
        if (token) {
            getUserData(token , updateUser)
        }
    }, [token])

    return (
        <authContext.Provider value={{
            token,
            updateToken,
            username,
            updateUsername,
            user,
            updateUser,
            currentPost,
            updateCurrentPost,
        }}>
            {children}
        </authContext.Provider>
    )
}

export default AuthContextProvider