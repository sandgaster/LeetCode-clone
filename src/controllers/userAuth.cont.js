import e from "express";
import { UserSchema } from "../model/user"
import { uservalidator } from "../utils/uservalidator";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

// register 
export const register = async (req, res)=>{

    try{

        //validate data 
        uservalidator(req.body)

        const {firstname , emainId , password } = req.body;

        req.body.password = await bcrypt.hash(password ,10)

        //token create 
        const user =  await UserSchema.create(req.body)
        const token = jwt.sign(
            {emainId: emainId,
            _id:user._id
            },
            process.env.SECRET_KEY,
            {expiresIn: 60*60}
        )
        res.cookies('token', token,{maxAge:60*60*1000})
        res.Status(200).send("register complete")

    }
    catch(err){
        res.Status(400).send('Error starting the server:', err);
    }

}


// login 

export const login = async (req , res)=>{

    try{
        const {emainId , password} = req.body;
        if(!emainId)
            throw new Error("Invalid Credentials");
        if(!password)
            throw new Error("Invalid Credentials");

        const user = UserSchema.findOne({emaiId});

        const match =await  bcrypt.compare(password , UserSchema.password)

        if(!match)
            throw new Error("Invalidd password")

        //token create 
        const token = jwt.sign(
            {emainId: emainId,
            _id:user._id
            },
            process.env.SECRET_KEY,
            {expiresIn: 60*60}
        )
        res.cookies('token', token,{maxAge:60*60*1000})
        res.Status(200).send("login Successfully")
        
    }
    catch(err){
        res.Status(401).send("errot :" +err)
    }

}


//logout 

//  export const logout = async( req , res )={
//     try{
//        const {token} =  res.cookies()

//     }
//     catch(err){
//         res.Status(401).send("error : "+err )
//     }

// }