export class NotFoundError extends Error {
    constructor(message) {
        super(message);
        this.status = 409;
        this.message = message;
        this.name = 'ConflictError';
    }
}
