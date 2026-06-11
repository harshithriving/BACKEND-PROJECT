import dotenv from "dotenv";
import express from "express";

dotenv.config({
    path : './.env'
})



const app = express();

import db_connection from "./db/db_connection.js";

db_connection()

.then (()=>{
    app.listen(process.env.PORT || 800 , ()=>{
        console.log(`Server is listening on ${process.env.PORT}`);
    })
})
.catch((err)=>{
    console.log("CONEECTION FAILED");
})















/*

( async () => {

    try{
        await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
        app.on("error" , (error)=>{
            console.log("Error" , error);
            throw error
        })

        app.listen(process.env.PORT , ()=>{
            console.log(`App is listeneing on PORT: ${process.env.PORT}`);
        })

    }catch (error){
        console.log("ERROR:" , error)
        throw error

    }

})()

*/