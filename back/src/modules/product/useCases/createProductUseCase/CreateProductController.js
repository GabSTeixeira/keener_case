import { Container } from "../../../../Container.js";
import { CreateProductSchema } from "../../schemas/CreateProductSchema.js";

export class CreateProductController {
    async handle(request, response) {

        const data = request.body

        const {
            name,
            price,
            stock
        } = CreateProductSchema.parse(data)

        const ownerId = request.user.id

        await Container.createProductService.execute({
            name,
            price,
            stock,
            owner_id: ownerId
        })

        response.status(204).send()
    }
}
