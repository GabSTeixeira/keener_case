import "dotenv/config"
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import { CorsConfig } from "./config/Cors.js";
import { Routes } from "./routes/Routes.js";
import { ErrorHandler } from "./error/ErrorHandler.js";

const port = process.env.PORT
const app = express()

app.disable('x-powered-by')
app.use(cors(CorsConfig))
app.use(cookieParser())
app.use(express.json())
app.use(Routes)
app.use(ErrorHandler)

if (port) {
    app.listen(port, () => {
        console.info(`back running on port ${port}`)
    })
} else {
    console.error('no port configured. Set a valid PORT environment variable.', 500)
    process.exit(1)
}
