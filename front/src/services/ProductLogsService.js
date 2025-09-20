
export const productLogsService = (axiosInstance) => ({
    getAll: async () => {
        return await axiosInstance.get("/product-log/")
    }
})
