
import express from "express";

import { createProblem,updateProblem,deleteProblem,getProblemById,getAllProblem,solvedAllProblembyUser,submittedProblem} from "../controllers/problemController.js";

import { userMiddleware } from "../Middleware/userMiddleware.js";
import { adminMiddleware } from "../Middleware/adminMiddleware.js";

const problemRouter = express.Router();

// Admin Routes
problemRouter.post("/create",  adminMiddleware, createProblem);
problemRouter.put("/update/:id",  adminMiddleware, updateProblem);
problemRouter.delete("/delete/:id",  adminMiddleware, deleteProblem);


problemRouter.get("/problemById/:id",userMiddleware,getProblemById);
problemRouter.get("/getAllProblem",userMiddleware, getAllProblem);
problemRouter.get("/problemSolvedByUser",userMiddleware, solvedAllProblembyUser);
problemRouter.get("/submittedProblem/:pid",userMiddleware,submittedProblem);


export default problemRouter;
