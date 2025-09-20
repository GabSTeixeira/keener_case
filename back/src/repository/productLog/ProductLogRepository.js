import { product, product_log } from "../PrismaClient.js";

export class ProductLogRepository {
    async createProductLog(logData) {
        await product_log.create({ data: logData })
    }

    async listProductLogsByUser(ownerId) {
        return product_log.findMany({
            where: {
                product: {
                    owner_id: ownerId
                }
            },
            include: {
                product: {
                    select: {
                        name: true
                    }
                }
            },
            orderBy: {
                created_at: "desc"
            }
        })
    }
}
