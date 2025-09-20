
export class UserLogoutController {
    async handle(_request, response) {
        response.clearCookie("refreshToken", {
            httpOnly: true,
            secure: false,
            sameSite: "Lax",
        })

        response.sendStatus(204)
    }
}
