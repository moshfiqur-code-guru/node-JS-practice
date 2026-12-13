// let person = require("./person")
// let lodash = require("lodash")

// a = [1, 2, 3, 4, 5]

// // console.log(lodash.last(a))
// console.log(person.age)
// person.print()

// // const fs = require("fs")
// // // console.log(fs)

// // fs.readFile('test.txt', 'utf8', (error, data) => {
// //     if (error) {
// //         console.error("Error reading file")
// //         return;
// //     } else {
// //         console.log("file content:", data)
// //     }
// // })

// const fs = require("fs").promises;

// async function readAnyFile() {

//     try{
//         const data=await fs.readFile('test.txt','utf8');
//         console.log("file content:",data);
//     }catch(error){
//         console.log(error);
//     }
// }

// readAnyFile();

// console.log("this is my second part")

// import fs from "node:fs/promises";
// // import person from "./person.js"
// // console.log(person.age)

// await fs.mkdir("./assets/uploads", { recursive: true });

// await fs.writeFile("./assets/uploads/hello.txt", "hello");


import express from "express";

import cors from "cors"

import isAuthenticated from "./Middleware/AuthMiddleware.js";

import logger from "./utils/logger.js";

import dotenv from "dotenv"

dotenv.config()

const app = express();
const PORT = process.env.PORT;

// http://localhost:5050/users

app.set('etag', false)
app.use(cors('*'))

app.get("/health", (req, res)=>{
    res.status(200).json({message: "faHHHHHHHHHH"})
})

const middleware=(req, res, next)=>{
    logger.debug("middleware is running")
    next();
}

app.use(middleware)
app.get("/users",isAuthenticated, (req, res)=>{
    res.status(204).json({
        success:true,
        message: "user fetched successfully",
        users: [
            { id: 1, name:'sadik'},
            { id: 2, name:'moshfiqur'}
        ]
    })
})

app.listen(PORT,()=>logger.info("test server is starting on port: http://localhost:"+PORT));