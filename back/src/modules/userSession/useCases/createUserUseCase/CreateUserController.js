import { Container } from "../../../../Container.js";
import { CreateUserSchema } from "../../schemas/CreateUserSchema.js";

export class CreateUserController {
    async handle(request, response) {

        const data = request.body

        const {
            name,
            email,
            password
        } = CreateUserSchema.parse(data)

        await Container.createUserService.execute({
            name,
            email,
            password
        })

        response.status(204).send()
    }
}
