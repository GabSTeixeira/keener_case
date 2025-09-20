import { Container } from "../../../../Container.js";

export class ListProductController {
    async handle(request, response) {
        const ownerId = request.user.id

        const products = await Container.listProductService.execute(ownerId)

        response.status(200).json(products)
    }
}
