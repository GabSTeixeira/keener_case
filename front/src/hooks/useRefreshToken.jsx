import { useCallback } from "react"
import { api } from "../services/Api"
import useAuth from "./useAuth"
import { userSessionService } from "../services/UserSession"
import useLogout from "./useLogout"

const useRefreshToken = () => {
    const { setAuth } = useAuth()
    const logout = useLogout()

    const refreshToken = useCallback(async () => {
        try {
            const response = await userSessionService(api).refreshToken()

            if (response?.status === 200)
                setAuth({
                    isLoggedIn: true,
                    token: response.data.token
                })

            return response?.data?.token
        } catch (error) {
            console.error(error)
            logout()
        }
    }, [setAuth, logout])

    return refreshToken
}

export default useRefreshToken
