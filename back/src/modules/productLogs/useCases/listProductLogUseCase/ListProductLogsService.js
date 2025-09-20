import { bufferToString, stringTobuffer } from "../../../../util/UuidBuffer.js";

export class ListProductLogsService {
    constructor(productLogRepository) {
        this.productLogRepository = productLogRepository
    }

    async execute(ownerId) {
        const ownerIdBuffer = stringTobuffer(ownerId)

        const productLogs = await this.productLogRepository.listProductLogsByUser(ownerIdBuffer)

        const formattedProductLogs = productLogs.map((productLog) => ({
            ...productLog,
            id: bufferToString(productLog.id),
            product_id: bufferToString(productLog.product_id)
        }))

        const groupedLogsByProducts = formattedProductLogs.reduce((acc, log) => {
            const prodId = log.product_id

            if (!acc[prodId]) {
                acc[prodId] = {
                    product_id: prodId,
                    product_name: log.product.name,
                    logs: []
                }
            }

            delete log.product_id
            delete log.product
            acc[prodId].logs.push(log)

            return acc
        }, {})

        return Object.values(groupedLogsByProducts)
    }
}
