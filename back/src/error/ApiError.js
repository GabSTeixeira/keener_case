
export class ApiError {
    message
    status

    constructor(message, status = 500) {
        this.status = status
        this.message = message
    }
}
