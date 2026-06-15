import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser";


const app = express();

app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
}))

//SETTING UP DATA CONFIGURATION AND TELLING THE APP HOW TO HANDLE DATA.

//syntax: 
// app.use(express.method_name({
//     settings
// }))



app.use(express.json({
    limit: "16kb"
}))


//url receving through frontend.
app.use(express.urlencoded({
    extended: true,
    limit: "16kb"
}))


//used to store assets(pdf, docs etc)in a folder we made.
app.use(express.static("public"))



app.use(cookieParser())


export {app}
