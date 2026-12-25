import express from "express";
import { register , login ,logout } from "../controllers/userAuth.cont.js";
import { userMiddleware } from "../Middleware/userMiddleware.js";


export const AuthRouter = express.Router();


// Register user 
AuthRouter.post('/register' , register)

// login 
AuthRouter.post('/login' , login)


// // logout 
AuthRouter.post('/logout' ,userMiddleware, logout)

// // get profile
// AuthRouter.get('/getprofile' , getprofile)
