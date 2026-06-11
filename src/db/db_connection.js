import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const db_connection = async () =>{
    try{
        const db_connectioninstance = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);
        console.log(`MONGO DB CONNECTED , DB HOST : ${db_connectioninstance.connection.host}`);     

    }catch(error){
        console.log("Error : " , error);
        process.exit(1)
    }


}

export default db_connection;


