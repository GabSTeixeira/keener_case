import { useCallback } from "react"
import useAuth from "./useAuth"
import { api } from "../services/Api"
import { userSessionService } from "../services/UserSession"
import { useNavigate, useLocation } from "react-router-dom"

const useLogout = () => {
    const { setAuth, setPersist } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()

    const logout = useCallback(async () => {
        try {
            await userSessionService(api).logout()
        } catch (err) {
            console.error(err)
        } finally {
            setAuth({ isLoggedIn: false, token: null })
            setPersist(false)

            const publicPaths = ["/login", "/register"]
            const isPublic = publicPaths.includes(location.pathname)

            if (!isPublic) {
                navigate("/login")
            }
        }
    }, [setAuth, setPersist, navigate, location.pathname])

    return logout
}

export default useLogout
