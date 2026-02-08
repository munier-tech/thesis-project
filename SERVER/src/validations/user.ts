import {body} from "express-validator"

export const validationSchema = [
    body("email").isEmail().notEmpty().withMessage("email must be a valid email address"),
    body("username").isString().notEmpty().withMessage("username must be string only").matches(/[a-zA-Z]/).isLength({ min: 5 , max : 100 }),
    body("password").notEmpty().isLength({ min : 8 , max : 100  }).withMessage("password cannot lower than 8 and exceed than 100"),
    body("confirmPassword").notEmpty().isLength({ min : 8 , max : 100  }).withMessage("password cannot lower than 8 and exceed than 100")
]