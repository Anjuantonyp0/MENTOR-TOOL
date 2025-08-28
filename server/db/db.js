
import mongoose from 'mongoose';
import { configDotenv } from 'dotenv';
configDotenv();

const connectToDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL).then(() => {
            console.log("Connected to MongoDB");
        });
        } catch(error){
            console.log(error)
    }
}
export default connectToDatabase;