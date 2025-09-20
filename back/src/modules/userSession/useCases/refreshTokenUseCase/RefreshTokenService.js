import jwt from "jsonwebtoken";
import { ErrorMessages } from "../../../../error/ErrorMessages.js";
import { ApiError } from "../../../../error/ApiError.js";

export class RefreshTokenService {
    constructor(userRepository) {
        this.userRepository = userRepository
    }

    async execute(refreshToken) {

        if (!refreshToken || refreshToken.trim().length == 0)
            throw new ApiError(ErrorMessages.missingToken, 401)

        const tokenDecoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET)
        if (!tokenDecoded || typeof tokenDecoded !== "object")
            throw new ApiError(ErrorMessages.invalidToken, 401)

        const userFound = await this.userRepository.findUserByEmail(tokenDecoded.email)
        if (!userFound)
            throw new ApiError(ErrorMessages.invalidToken, 400)

        return jwt.sign(
            {
                id: tokenDecoded.id,
                email: tokenDecoded.email
            },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_TOKEN_TIMEOUT }
        )
    }
}
