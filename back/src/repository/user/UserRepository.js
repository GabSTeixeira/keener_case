import { user } from "../PrismaClient.js";

export class UserRepository {
    async createUser(userData) {
        await user.create({ data: userData })
    }

    async findUser(userId) {
        return await user.findUnique({ where: { id: userId } })
    }

    async findUserByEmail(userEmail) {
        return await user.findUnique({ where: { email: userEmail } })
    }
}
