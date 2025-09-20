import { generateBinaryUUID } from "../../../../util/UuidBuffer.js";

export class CreateProductLogService {
    constructor(productLogRepository) {
        this.ProductLogRepository = productLogRepository
    }

    async execute(logData) {
        const id = generateBinaryUUID()

        await this.ProductLogRepository.createProductLog({
            ...logData,
            id
        })
    }
}
