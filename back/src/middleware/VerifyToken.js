import jwt from "jsonwebtoken";
import { ApiError } from "../error/ApiError.js";
import { ErrorMessages } from "../error/ErrorMessages.js";

export const VerifyToken = async (request, _response, next) => {
    const token = request.headers.authorization

    if (!token || token.trim().length == 0)
        throw new ApiError(ErrorMessages.missingToken, 401)

    if (!token.startsWith("Bearer"))
        throw new ApiError(ErrorMessages.invalidToken, 401)

    const rawToken = token.substring(7, token.length)
    const jwtSecret = process.env.JWT_SECRET

    const tokenDecoded = jwt.verify(rawToken, jwtSecret)

    if (!tokenDecoded || typeof tokenDecoded !== "object")
        throw new ApiError(ErrorMessages.invalidToken, 401)

    request.user = {
        id: tokenDecoded.id,
        email: tokenDecoded.email
    }

    next()
}
