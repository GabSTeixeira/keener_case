import z from "zod";

export const UpdateProductStockSchema = z.object({
    id: z.string(),
    operation: z.enum(["IN", "OUT"]),
    quantity: z.number().positive(),
})
