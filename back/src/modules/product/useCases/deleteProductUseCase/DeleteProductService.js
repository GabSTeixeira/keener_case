import { EnumLogType } from "../../../productLogs/enum/EnumLogType.js";
import { stringTobuffer } from "../../../../util/UuidBuffer.js";

export class DeleteProductService {
    constructor(productRepository, productLogService) {
        this.productRepository = productRepository
        this.productLogService = productLogService
    }

    async execute(productData) {
        const productId = stringTobuffer(productData.id)
        const ownerId = stringTobuffer(productData.ownerId)

        const productDeleted = await this.productRepository.deleteProductByUser(
            productId,
            ownerId
        )

        await this.productLogService.execute({
            product_id: productId,
            old_stock: productDeleted.stock,
            new_stock: productDeleted.stock,
            type: EnumLogType.DELETE
        })
    }
}
