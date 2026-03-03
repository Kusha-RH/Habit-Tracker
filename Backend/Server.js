import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors'
import {connectDB} from "./Config/db.js"
import habitRoutes from "./Routes/habitRoutes.js"
dotenv.config();
connectDB();

const app=express();
app.use(cors());
app.use(express.json());

app.use("/api/habits",habitRoutes);

const port = process.env.PORT || 5000;

app.listen(port,()=>{
    console.log(`server running on http://localhost:${port}`);
})

