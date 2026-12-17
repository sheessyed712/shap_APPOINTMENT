import express from "express";

import cors from "cors";
import dotenv from "dotenv";
import {sequelize} from "./models/index.js";
dotenv.config();
import authRoutes from "./routes/auth.routes.js";
const app=express();
app.use(cors());
app.use(express.json());


app.use("/api/auth",authRoutes);

const startServer=async ()=>{
    try{
        await sequelize.authenticate();
        console.log("Database connected successfully");
        await sequelize.sync({alter:true});
        console.log("Database synchronized successfully");
        app.listen(process.env.PORT,()=>{
            console.log(`Server is running on port ${process.env.PORT}`);
        });
    }
    catch(error){
        console.error("Error starting server:", error);
    }
}
startServer();
