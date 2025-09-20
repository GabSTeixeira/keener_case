import { Container } from "../../../../Container.js";
import { UserLoginSchema } from "../../schemas/UserLoginSchema.js";

export class UserLoginController {
    async handle(request, response) {

        const data = request.body

        const {
            email,
            password
        } = UserLoginSchema.parse(data)

        const { token, refreshToken } = await Container.userLoginService.execute({
            email,
            password
        })

        const sevenDaysInSeconds = 7 * 24 * 60 * 60 * 1000

        response.status(200).cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: false,
            sameSite: "Lax",
            maxAge: sevenDaysInSeconds
        }).json({ token })
    }
}
