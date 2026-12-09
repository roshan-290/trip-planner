import { body } from "express-validator";

export const createTripValidator = [
    body('title')
        .notEmpty()
        .withMessage("Title can not be empty")
        .isString()
        .withMessage("Title must be a string")
        .isLength({ max: 40 })
        .withMessage("Must be less than 40 characters")
        .trim()
        .escape(),
    body('description')
        .optional()
        .isString()
        .withMessage("Description must be a string")
        .trim()
        .escape(),
    body('starDate')
        .notEmpty()
        .withMessage("Start date can not be empty")
        .isISO8601()
        .withMessage("Start date must be a valid date"),
    body('endDate')
        .notEmpty()
        .withMessage("End date can not be empty")
        .isISO8601()
        .withMessage("End date must be a valid date")
        .custom((value, { req }) => {
            if (new Date(value) < new Date(req.body.startDate)) {
                throw new Error("End date must be after start date");
            }

            return true;
        }),

    body('destinations')
        .notEmpty()
        .withMessage("Destinations can not be empty")
        .isArray({ min: 1 })
        .withMessage("Must be an array with atleast 1 item"),
    body('budget.total')
        .notEmpty()
        .withMessage("Total budget can not be empty")
        .isNumeric()
        .withMessage("Total budget must be a number")
        .custom((value)=> {
            if(value < 0){
                throw new ValidationError("Total budget must be greater than 0.")
            }
            
            return true;
        }),
        
    body('budget.spent')
        .optional()
        .isNumeric()
        .withMessage("Budget spent must be a number"),
    body('budget.expenses')
        .optional()
        .isArray()
        .withMessage("Budget expenses must be an array")
    ]

import { body } from "express-validator";

export const updateTripValidator = [
    body('title')
        .optional()
        .isString()
        .withMessage("Title can not be empty")
        .isString()
        .withMessage("Title must be a string")
        .isLength({ max: 40 })
        .withMessage("Must be less than 40 characters")
        .trim()
        .escape(),
    body('description')
        .optional()
        .isString()
        .withMessage("Description must be a string")
        .trim()
        .escape(),
    body('starDate')
        .optional()
        .isString()
        .withMessage("Start date can not be empty")
        .isISO8601()
        .withMessage("Start date must be a valid date"),
    body('endDate')
        .optional()
        .isString()
        .withMessage("End date can not be empty")
        .isISO8601()
        .withMessage("End date must be a valid date")
        .custom((value, { req }) => {
            if (new Date(value) < new Date(req.body.startDate)) {
                throw new Error("End date must be after start date");
            }

            return true;
        }),

    body('destinations')
        .optional()
        .isString()
        .notEmpty()
        .withMessage("Destinations can not be empty")
        .isArray({ min: 1 })
        .withMessage("Must be an array with atleast 1 item"),
    body('budget.total')
        .optional()
        .isNumeric()
        .withMessage("Total budget must be a number")
        .custom((value)=> {
            if(value < 0){
                throw new ValidationError("Total budget must be greater than 0.")
            }

            return true;
        })
        ,
    body('budget.spent')
        .optional()
        .isNumeric()
        .withMessage("Budget spent must be a number"),
    body('budget.expenses')
        .optional()
        .isArray()
        .withMessage("Budget expenses must be an array")
    ]