import express from "express";

const AuthRouter = express.Router();


// Register user 
AuthRouter.post('/register' , register)

// login 
AuthRouter.post('/login' , login)


// logout 
AuthRouter.post('/logout' , logout)

// get profile
AuthRouter.get('/getprofile' , getprofile)