
// import { redisClient } from "../config/redic.js";
import { User } from "../model/user.js";
import { uservalidator } from "../utils/uservalidator.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// register
export const register = async (req, res) => {

    try {

        // validate data
        uservalidator(req.body);

        const {firstname ,  emailId, password } = req.body;
        

        req.body.password = await bcrypt.hash(password, 10);

        // create user
        const user = await User.create(req.body);

        // token create
        const token = jwt.sign(
            {
                emailId: emailId,
                _id: user._id
            },
            process.env.SECRET_KEY,
            { expiresIn: 60 * 60 }
        );

        res.cookie("token", token, {
            maxAge: 60 * 60 * 1000,
            httpOnly: true
        });

        res.status(201).send({
            message: "User registered successfully"
        });

    }
    catch (err) {
        res.status(400).send({
            message: err.message
        });
    }

};


// login
export const login = async (req, res) => {

    try {

        const { emailId, password } = req.body;

        if (!emailId)
            throw new Error("Invalid Credentials");

        if (!password)
            throw new Error("Invalid Credentials");

        const user = await User.findOne({ emailId });

        if (!user)
            throw new Error("Invalid Credentials");

        const match = await bcrypt.compare(password, user.password);

        if (!match)
            throw new Error("Invalid Credentials");

        // token create
        const token = jwt.sign(
            {
                emailId: emailId,
                _id: user._id
            },
            process.env.SECRET_KEY,
            { expiresIn: 60 * 60 }
        );

        res.cookie("token", token, {
            maxAge: 60 * 60 * 1000,
            httpOnly: true
        });

        res.status(200).send({
            message: "Login Successfully"
        });

    }
    catch (err) {
        res.status(401).send({
            message: err.message
        });
    }

};


// logout
export const logout = async (req, res) => {

    try {
        const token = req.cookies.token;
        if (!token)
            throw new Error("User already logged out");
        const payload = jwt.decode(token);

        // // block token in Redis
        // await redisClient.set(`token:${token}`, 'Blocked');
        // await redisClient.expiresIn(`token:${token}`, payload.exp);
        

        // clear cookie
        res.clearCookie("token", {
            httpOnly: true
        });

        res.status(200).send({
            message: "Logout Successfully"
        });

    }
    catch (err) {
        res.status(400).send({
            message: err.message
        });
    }

};



