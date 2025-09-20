import { Container } from "../../../../Container.js";
import { GetProductByIdSchema } from "../../schemas/GetProductByIdSchema.js";

export class GetProductByIdController {
    async handle(request, response) {

        const { productId } = request.params
        const ownerId = request.user.id

        const { id } = GetProductByIdSchema.parse({ id: productId })

        const product = await Container
            .getProductByIdService
            .execute(id, ownerId)

        response.status(200).json(product)
    }
}
