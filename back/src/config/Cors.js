
const allowedOrigins = [
    "http://localhost:5173"
]

export const CorsConfig = {
    origin: allowedOrigins,
    credentials: true,
    methods: "GET, POST, PUT, DELETE, PATCH",
}
