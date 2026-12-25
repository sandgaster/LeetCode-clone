import express from 'express';
import cookieParser from 'cookie-parser';
import {AuthRouter} from "./routes/userAuth.js";
import problemRouter from './routes/problemCreator.js';



const app = express();
app.use(cookieParser());
app.use(express.json());

// Authnatication 
app.use("/user" , AuthRouter)

// problem
app.use("/problem",problemRouter)







export default app;