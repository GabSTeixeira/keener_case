import { stringTobuffer, generateBinaryUUID } from "../../../../util/UuidBuffer.js";
import { EnumLogType } from "../../../productLogs/enum/EnumLogType.js";

export class CreateProductService {
    constructor(productRepository, productLogService) {
        this.productRepository = productRepository
        this.productLogService = productLogService
    }

    async execute(productData) {
        const id = generateBinaryUUID()

        const productCreated = await this.productRepository.createProduct({
            ...productData,
            id,
            owner_id: stringTobuffer(productData.owner_id)
        })

        await this.productLogService.execute({
            product_id: id,
            old_stock: productCreated.stock,
            new_stock: productCreated.stock,
            type: EnumLogType.CREATE
        })
    }
}
