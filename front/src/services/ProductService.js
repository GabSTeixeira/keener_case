
export const productService = (axiosInstance) => ({
    create: async (name, price, stock) => {
        return await axiosInstance.post("/product/", {
            name,
            price,
            stock
        })
    },
    get: async (productId) => {
        return await axiosInstance.get(`product/${productId}`)
    },
    getAll: async () => {
        return await axiosInstance.get("/product/")
    },
    updateStock: async (productId, operation, quantity) => {
        return await axiosInstance.patch(`/product/stock/${productId}`, {
            operation,
            quantity
        })
    },
    delete: async (productId) => {
        return await axiosInstance.delete(`/product/${productId}`)
    }
})
