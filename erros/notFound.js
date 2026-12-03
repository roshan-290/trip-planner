export class NotFoundError extends Error {
    constructor(message, errors = []) {
        super(message);
        this.name = 400;
        this.message = message;
        this.errors = errors;
        this.name = 'ValidationError';

    }
}
