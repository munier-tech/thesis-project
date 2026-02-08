import express from "express";
import { signUp } from "../controllers/auth.controller";
import { validationSchema } from "../validations/user";
import { validationMiddleware } from "../middlewares/authentication";
const router = express.Router();

router.post("/signUp", validationSchema, validationMiddleware, signUp);

export default router;
