import { ApiError } from "../../../../error/ApiError.js";
import { ErrorMessages } from "../../../../error/ErrorMessages.js";
import { generateBinaryUUID } from "../../../../util/UuidBuffer.js";
import { hash } from "bcrypt";

export class CreateUserService {
    constructor(userRepository) {
        this.userRepository = userRepository
    }

    async execute(userData) {
        const id = generateBinaryUUID()

        const passwordSalt = process.env.BCRYPT_SALT

        if (!passwordSalt)
            throw new ApiError(ErrorMessages.missingBcryptSalt)

        const hashPassword = await hash(userData.password, Number(passwordSalt))

        const user = await this.userRepository.findUserByEmail(userData.email)

        if (user)
            throw new ApiError(ErrorMessages.userAlreadyExists)

        await this.userRepository.createUser({
            ...userData,
            id,
            password: hashPassword
        })
    }
}
