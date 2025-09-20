import { ApiError } from "../../../../error/ApiError.js";
import { ErrorMessages } from "../../../../error/ErrorMessages.js";
import { bufferToString, stringTobuffer } from "../../../../util/UuidBuffer.js";

export class GetProductByIdService {
    constructor(productRepository) {
        this.productRepository = productRepository
    }

    async execute(productId, ownerId) {
        const ownerIdBuffer = stringTobuffer(ownerId)
        const productIdBuffer = stringTobuffer(productId)

        const product = await this.productRepository
            .findProductByIdAndUser(productIdBuffer, ownerIdBuffer)

        if (!product)
            throw new ApiError(ErrorMessages.productNotFound)

        return {
            ...product,
            id: bufferToString(product.id),
            owner_id: bufferToString(product.owner_id)
        }
    }
}
