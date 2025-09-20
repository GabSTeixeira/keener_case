import { Container } from "../../../../Container.js";
import { DeleteProductSchema } from "../../schemas/DeleteProductSchema.js";

export class DeleteProductController {
    async handle(request, response) {

        const { productId } = request.params

        const { id } = DeleteProductSchema.parse({ id: productId })

        const ownerId = request.user.id

        await Container.deleteProductService.execute({
            id,
            ownerId
        })

        response.status(204).send()
    }
}
