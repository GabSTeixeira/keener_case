import { useEffect } from "react"
import { apiPrivate } from "../services/Api"
import useAuth from "./useAuth"
import useRefreshToken from "./useRefreshToken"
import useLogout from "./useLogout"
import { useNavigate } from "react-router-dom"

const useApiPrivate = () => {
    const refresh = useRefreshToken()
    const { auth } = useAuth()
    const logout = useLogout()
    const navigate = useNavigate()

    useEffect(() => {
        const requestIntercept = apiPrivate.interceptors.request.use(
            config => {
                if (!config.headers["Authorization"]) {
                    config.headers["Authorization"] = `Bearer ${auth?.token}`
                }
                return config
            },
            (error) => Promise.reject(error)
        )

        const responseIntercept = apiPrivate.interceptors.response.use(
            response => response,
            async (error) => {
                const prevReq = error?.config

                if (error?.response?.status === 401) {
                    if (!prevReq?.sent) {
                        prevReq.sent = true

                        const newToken = await refresh()
                        prevReq.headers["Authorization"] = `Bearer ${newToken}`
                        return apiPrivate(prevReq)
                    }
                }

                logout()
                return Promise.reject(error)
            }
        )

        return () => {
            apiPrivate.interceptors.request.eject(requestIntercept)
            apiPrivate.interceptors.response.eject(responseIntercept)
        }
    }, [auth, refresh, logout, navigate])

    return apiPrivate
}

export default useApiPrivate
