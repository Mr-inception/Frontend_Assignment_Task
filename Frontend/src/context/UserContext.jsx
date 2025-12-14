import React, { createContext, useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export const dataContext = createContext()

const UserProvider = ({ children }) => {
    let [userData, setUserData] = useState(null)
    let [loading, setLoading] = useState(true)
    const serverUrl = "http://localhost:8000"
    const navigate = useNavigate()

    const getUserData = async () => {
        try {
            let { data } = await axios.get(serverUrl + "/api/getUserData", {
                withCredentials: true
            })
            setUserData(data.user)
        } catch (error) {
            console.log(error)

        } finally {
            setLoading(false)
        }
    }
    const value = {
        serverUrl,
        userData,
        setUserData,
        getUserData,
        loading
    }

    useEffect(() => {

        getUserData()
    }, [])
    return (
        <dataContext.Provider value={value}>
            {children}
        </dataContext.Provider>
    )
}

export default UserProvider