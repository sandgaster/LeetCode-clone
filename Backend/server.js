
import dotenv from 'dotenv';
dotenv.config();

import app from './src/app.js';
import { connectDB } from './src/config/db.js';
// import { redisClient } from './src/config/redic.js';

async function startServer() {

    const PORT = process.env.PORT || 3000;

    try {

        await connectDB();

        // await redisClient.connect();

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });

    }
    catch (err) {

        console.error('Error starting the server:', err);

        process.exit(1);
    }

}

startServer();
