import { Container } from "../../../../Container.js";

export class ListProductLogsController {
    async handle(request, response) {
        const ownerId = request.user.id

        const productLogs = await Container.listProductLogsService.execute(ownerId)

        response.status(200).json(productLogs)
    }
}
