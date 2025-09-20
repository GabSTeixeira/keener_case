import jwt from "jsonwebtoken"

export const ErrorHandler = (err, _req, res, _next) => {
    console.error(err)

    const { TokenExpiredError } = jwt
    if (err instanceof TokenExpiredError)
        err.status = 401

    const status = err.status || 500
    const message = err.message || "Internal Server Error"

    return res.status(status).json({
        status,
        message
    })
}

