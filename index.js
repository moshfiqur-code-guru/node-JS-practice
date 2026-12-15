
import express from "express";

import cors from "cors"

import isAuthenticated from "./Middleware/AuthMiddleware.js";

import logger from "./utils/logger.js";

import dotenv from "dotenv"
import connectDB from "./config/DBConnection.js";
import User from "./model/user.model.js";

dotenv.config()

const app = express();
const PORT = process.env.PORT;

// http://localhost:5050/users

app.set('etag', false)
app.use(cors('*'))
app.use(express.json())

app.post("/users", async(req, res)=>{
    try{
    //    const user = await User.create({
    //         firstname:"Moshfiqur",
    //         lastname:"Rahman",
    //         email:"example@gmail.com",
    //         gendar:"Male"
    //     })
        const user = await User.create(req.body)
        logger.info(req.body)
        res.status(202).json({success:true, message:"Successful", data: user})

    } catch(error){
        res.status(500).json({success:false, message: error.message})

    }
})





const startServer = ()=>{
    app.listen(PORT, async()=>{
        logger.info("test server is starting on port: http://localhost:"+PORT)
        await connectDB();
    });
}

startServer();