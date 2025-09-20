import { PrismaClient } from '@prisma/client'

export const {
    user,
    product,
    product_log,
    $on
} = new PrismaClient()

