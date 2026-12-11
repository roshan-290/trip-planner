export class UnauthorizedError extends Error {
    constructor(message) {
        super(message);
        this.name = "UnauthorizedError";
        this.status = 401;
        this.message = message || "Unauthorized access.";
    }
}