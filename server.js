import app from './src/app.js';
import dotenv from 'dotenv';
import { connectDB }  from './src/config/db.js';

dotenv.config();

function startServer() {
  const PORT = process.env.PORT || 3000;
  try{
    connectDB();
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);       
    });
 }catch(err){
    console.error('Error starting the server:', err);
    process.exit(1);
 }

}

startServer();