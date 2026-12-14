import { validate } from "./validate";

export const createBaggageValidator = [
    body('name')
        .notEmpty()
        .withMessage("Name can not be empty")
        .isString()
        .withMessage("Name must be a string")
        .trim()
        .escape(),
    body('packed')
        .optional()
        .isBoolean()
        .withMessage("Must be either true or false"),
    body('quantity')
        .notEmpty()
        .withMessage("Quantity can not be empty")
        .custom((value)=> {
            if(value < 0){
                throw new ValidationError("Quantity can not be less than 0.")
            }

            return true;
        }),
        validate

    ]

export const updateBaggageValidator = [
    body('name')
        .Optional()
        .withMessage("Name can not be empty")
        .isString()
        .withMessage("Name must be a string")
        .trim()
        .escape(),
    body('packed')
        .optional()
        .isBoolean()
        .withMessage("Must be either true or false"),
    body('quantity')
        .Optional()
        .withMessage("Quantity can not be empty")
        .custom((value)=> {
            if(value < 0){
                throw new ValidationError("Quantity can not be less than 0.")
            }

            return true;
        }),
        validate

    ]