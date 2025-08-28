import express from 'express';
import cors from 'cors';
import { configDotenv } from 'dotenv';
import mongoose from 'mongoose';
import connectToDatabase from './db/db.js';
import authRouter from './routes/auth.js';

connectToDatabase();


const app = express();
app.use(cors());
app.use(express.json());
configDotenv();
app.use('/api/auth', authRouter);

// Default route
app.get("/", (req, res) => {
  res.send("Welcom to ICTAK");
});

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
