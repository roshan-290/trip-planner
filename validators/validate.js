import { validationResult } from "express-validator"
import { ValidationError } from "../erros/validation.js";


export const validate = (req, res, next) => {
    const errors = validationResult(req);

    if(!errors.isEmpty())
        return next(new ValidationError
    ("Validation failed", errors.array() ));

    next();
}

