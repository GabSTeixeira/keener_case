import { v4, stringify, parse, validate } from "uuid";
import { ErrorMessages } from "../error/ErrorMessages.js";
import { ApiError } from "../error/ApiError.js";

export const generateUUID = () => {
    return v4()
}

export const generateBinaryUUID = () => {
    const uuid = v4()
    return parse(uuid)
}

export const bufferToString = (uuidData) => {
    if (uuidData instanceof Uint8Array)
        return stringify(uuidData)

    throw new ApiError(ErrorMessages.uuidConversionError)
}

export const stringTobuffer = (uuidData) => {
    if (typeof uuidData === "string" && validate(uuidData))
        return parse(uuidData)

    throw new ApiError(ErrorMessages.uuidConversionError)
}
