import jwt from "jsonwebtoken";
import { compare } from "bcrypt";
import { ApiError } from "../../../../error/ApiError.js";
import { bufferToString } from "../../../../util/UuidBuffer.js";
import { ErrorMessages } from "../../../../error/ErrorMessages.js";

export class UserLoginService {
    constructor(userRepository) {
        this.userRepository = userRepository
    }

    async execute(loginData) {
        const userFound = await this.userRepository.findUserByEmail(loginData.email)

        if (!userFound)
            throw new ApiError(ErrorMessages.invalidLogin, 400)

        const isValidPassword = await compare(loginData.password, userFound.password)

        if (!isValidPassword)
            throw new ApiError(ErrorMessages.invalidLogin, 400)

        const payload = {
            id: bufferToString(userFound.id),
            email: userFound.email
        }

        const token = jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_TOKEN_TIMEOUT }
        )

        const refreshToken = jwt.sign(
            payload,
            process.env.JWT_REFRESH_SECRET,
            { expiresIn: process.env.JWT_REFRESH_TIMEOUT }
        )

        return { token, refreshToken }
    }
}
