import { bufferToString, stringTobuffer } from "../../../../util/UuidBuffer.js";

export class ListProductService {
    constructor(productRepository) {
        this.productRepository = productRepository
    }

    async execute(ownerId) {
        const ownerIdBuffer = stringTobuffer(ownerId)

        const products = await this.productRepository.listProductByUser(ownerIdBuffer)

        return products.map((product) => ({
            ...product,
            id: bufferToString(product.id),
            owner_id: bufferToString(product.owner_id)
        }))
    }
}
