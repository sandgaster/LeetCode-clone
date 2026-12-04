import express from 'express';
import cookieParser from 'cookie-parser';
import {AuthRouter} from "./routes/userAuth.js";



const app = express();
app.use(cookieParser());
app.use(express.json());

// Authnatication 
app.use("/user" , AuthRouter)







export default app;