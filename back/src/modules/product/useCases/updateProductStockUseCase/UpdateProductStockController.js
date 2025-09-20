import { Container } from "../../../../Container.js";
import { UpdateProductStockSchema } from "../../schemas/UpdateProductStockSchema.js";

export class UpdateProductStockController {
    async handle(request, response) {

        const { productId } = request.params
        const data = request.body

        const {
            id,
            operation,
            quantity
        } = UpdateProductStockSchema.parse({ ...data, id: productId })

        const ownerId = request.user.id

        await Container.updateProductStockService.execute({
            id,
            operation,
            quantity,
            ownerId
        })

        response.status(204).send()
    }
}
