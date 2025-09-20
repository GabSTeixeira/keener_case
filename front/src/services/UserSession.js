export const userSessionService = (axiosInstance) => ({
    login: async (email, password) => {
        return await axiosInstance.post("/user-session/login", {
            email,
            password,
        }, { withCredentials: true })
    },
    logout: async () => {
        return await axiosInstance.post("/user-session/logout", {}, {
            withCredentials: true
        })
    },
    register: async (name, email, password) => {
        return await axiosInstance.post("/user-session/register", {
            name,
            email,
            password
        })
    },
    refreshToken: async () => {
        return await axiosInstance.get("/user-session/refresh-token", {
            withCredentials: true
        })
    }
})
