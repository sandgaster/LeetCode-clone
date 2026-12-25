import express from "express";
import { submitCode } from "../controllers/submissionController.js";
import { userMiddleware } from "../Middleware/userMiddleware.js";

const router = express.Router();

router.post("/submit", userMiddleware, submitCode);

export default router;