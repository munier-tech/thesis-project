import { validationResult } from "express-validator"
import { NextFunction, Request , Response } from "express"



export const validationMiddleware = (req : Request , res : Response , Next : NextFunction ) => {

    const errors = validationResult(req)

    if (!errors.isEmpty()) {
         res.status(400).json({ message : "something went wrong" , error : errors.array()})

         return
    }

    
    Next()
}