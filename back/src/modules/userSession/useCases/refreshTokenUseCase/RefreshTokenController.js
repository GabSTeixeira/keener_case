import { Container } from "../../../../Container.js";

export class RefreshTokenController {
    async handle(request, response) {
        const refreshToken = request.cookies.refreshToken

        const token = await Container.refreshTokenService.execute(refreshToken)

        return response.status(200).json({ token })
    }
}
