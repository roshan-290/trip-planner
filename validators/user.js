import { body } from "express-validator";
import User from "../models/user.js";
import { ValidationError } from "../erros/validation.js";
import { validate } from "./validate.js";

export const createUserValidator = [
    body('name')
        .notEmpty()
        .withMessage("Name can not be empty")
        .isAlpha()
        .withMessage("Name can only contain Letters")
        .trim()
        .escape(),
    body('address')
        .optional()
        .isString()
        .withMessage("Address must be a string")
        .trim()
        .escape(),
    body('password')
        .notEmpty()
        .withMessage("password can not be empty")
        .isLength({ min: 8 })
        .withMessage("Password must be at least 8 characters"),
    body('email')
        .notEmpty()
        .withMessage("Email can not be empty")
        .isEmail()
        .withMessage("Email must be a valid email address")
        .custom(async (value)=>{
            const user = await User.findOne
            ({email:value});

            if(user){
                throw new ValidationError("User already exists");
            }

            return true
        })
        ,validate
]



export const updateUserValidator = [
    body('name')
        .optional()
        .isAlpha()
        .withMessage("Name can only contain Letters")
        .trim()
        .escape(),
    body('address')
        .optional()
        .isString()
        .withMessage("Address must be a string")
        .trim()
        .escape(),
    body('password')
        .optional()
        .isLength({ min: 8 })
        .withMessage("Password must be at least 8 characters"),
    body('email')
        .optional()
        .isEmail()
        .withMessage("Email must be a valid email address")
        .custom(async (value)=>{
            const user = await User.findOne
            ({email:value});

            if(user){
                throw new ValidationError("User already exists");
            }

            return true
        })
        ,
        validate
]