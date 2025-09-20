import { product } from "../PrismaClient.js";

export class ProductRepository {
    async createProduct(productData) {
        return await product.create({ data: productData })
    }

    async updateProductStockByUser(productId, ownerId, productStock) {
        return await product.update({
            where: {
                id: productId,
                owner_id: ownerId,
                active: true
            },
            data: {
                stock: productStock
            }
        })
    }

    async findProductByIdAndUser(productId, ownerId) {
        return await product.findUnique({
            where: {
                id: productId,
                owner_id: ownerId,
                active: true
            }
        })
    }

    async listProductByUser(ownerId) {
        return product.findMany({
            where: {
                owner_id: ownerId,
                active: true
            },
            orderBy: {
                created_at: "desc"
            }
        })
    }

    async deleteProductByUser(productId, ownerId) {
        return await product.update({
            where: {
                id: productId,
                owner_id: ownerId
            },
            data: {
                active: false
            }
        })
    }
}
