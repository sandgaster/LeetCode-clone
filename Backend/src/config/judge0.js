
import axios from "axios";

const judge0 = axios.create({
    baseURL: process.env.JUDGE0_URL,
    headers: {
        "Content-Type": "application/json",
        "X-RapidAPI-Key": process.env.JUDGE0_API_KEY,
        "X-RapidAPI-Host": process.env.JUDGE0_HOST
    }
});

export default judge0;
