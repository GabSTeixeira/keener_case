import { ErrorMessages } from "../../../../error/ErrorMessages.js";
import { product } from "../../../../repository/PrismaClient.js";
import { stringTobuffer } from "../../../../util/UuidBuffer.js";

export class UpdateProductStockService {
    constructor(productRepository, productLogService) {
        this.productRepository = productRepository
        this.productLogService = productLogService
    }

    async execute(productStockData) {
        const productId = stringTobuffer(productStockData.id)
        const ownerId = stringTobuffer(productStockData.ownerId)

        const productFound = await this.productRepository.
            findProductByIdAndUser(productId, ownerId)

        if (!productFound)
            throw new ApiError(ErrorMessages.productNotFound)

        const newProductStock = this.updateProductStock(
            productFound.stock,
            productStockData.quantity,
            productStockData.operation
        )

        const productUpdated = await this.productRepository.updateProductStockByUser(
            productFound.id,
            productFound.owner_id,
            newProductStock
        )

        await this.productLogService.execute({
            product_id: productFound.id,
            old_stock: productFound.stock,
            new_stock: productUpdated.stock,
            quantity: productStockData.quantity,
            type: productStockData.operation
        })

        return productUpdated
    }

    updateProductStock(originalStock, quantity, operation) {
        if (operation === "IN") {
            return originalStock + quantity
        }

        if (operation === "OUT") {
            const newStock = originalStock - quantity
            return newStock < 0 ? 0 : newStock
        }
    }
}
