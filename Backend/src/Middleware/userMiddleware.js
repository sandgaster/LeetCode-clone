
import jwt from "jsonwebtoken";
import { User } from "../model/user.js";
// import { redisClient } from "../config/redic.js";

export const userMiddleware = async (req, res, next) => {

    try {
        const token = req.cookies.token;

        if (!token)
            throw new Error("Unauthorized user");

        const payload = jwt.verify(token, process.env.SECRET_KEY);

        const { _id } = payload;

        if (!_id)
            throw new Error("Unauthorized user");

        const result = await User.findById(_id);

        if (!result)
            throw new Error("Unauthorized user");

        // Check in Redis
        // const Isblocked = await redisClient.exists(`token:${token}`);

        // if (Isblocked)
        //     throw new Error("Unauthorized user");

        // req.result = result;

        next();

    }
    catch (err) {
        res.status(401).send({
            message: err.message
        });
    }

};
