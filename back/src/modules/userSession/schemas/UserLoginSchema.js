import z from "zod";

export const UserLoginSchema = z.object({
    email: z.email(),
    password: z.string()
})
