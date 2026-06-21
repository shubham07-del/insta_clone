import { useContext } from "react";
import { AuthContext } from "../auth.context";
import { login, register, getMe } from "../services/auth.api";
export const useAuth = ()=>{
    const context =  useContext(AuthContext)

    const {user, setUser, loading, setLoading} = context

    const handleLogin = async (username, password)=>{
        try {
            setLoading(true)
            const response = await login(username, password)
            setUser(response.user)
            setLoading(false)
            return { success: true }
        } catch (error) {
            setLoading(false)
            return { success: false, error: error?.response?.data?.message || "Login failed" }
        }
    }

    const handleRegister = async (username, email, password)=>{
        try {
            setLoading(true)
            const response = await register(username, email, password)
            setUser(response.user)
            setLoading(false)
            return { success: true }
        } catch (error) {
            setLoading(false)
            return { success: false, error: error?.response?.data?.message || "Registration failed" }
        }
    }

    const handleGetMe = async ()=>{
        try {
            setLoading(true)
            const response = await getMe()
            setUser(response.user)
            setLoading(false)
        } catch (error) {
            setLoading(false)
            console.error(error)
        }
    }

    return {
        user, loading, handleLogin, handleRegister, handleGetMe
    }
}