import styles from "./PersistLogin.module.css"
import { useState, useEffect, useRef } from "react"
import useRefreshToken from "../../hooks/useRefreshToken"
import useAuth from "../../hooks/useAuth"
import { Outlet } from "react-router-dom"
import useLogout from "../../hooks/useLogout"

const PersistLogin = () => {
    const [isLoading, setIsLoading] = useState(true)
    const { auth, persist } = useAuth()
    const refresh = useRefreshToken()
    const logout = useLogout()

    const persistRef = useRef(persist)

    useEffect(() => {
        persistRef.current = persist
    }, [persist])

    useEffect(() => {
        let isMounted = true

        const verifyRefreshToken = async () => {
            try {
                await refresh()
            } catch (err) {
                console.error(err)
            } finally {
                if (isMounted) setIsLoading(false)
            }
        }

        if (!auth?.token) {
            if (persistRef.current) {
                verifyRefreshToken()
            } else {
                setIsLoading(false)
                logout()
            }
        } else {
            setIsLoading(false)
        }

        return () => {
            isMounted = false
        }
    }, [auth?.token, refresh, logout])

    return (
        (persist && isLoading)
            ? <div className={styles.persistLoginContainer}>
                <h1>Carregando...</h1>
            </div>
            : <Outlet />
    )
}

export default PersistLogin
