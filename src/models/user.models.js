import mongoose from "mongoose";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"



const userSchema = new mongoose.Schema({
    username: {
        type : String,
        required : true,
        lowercase : true,
        unique:true,
        trim : true,
        index : true
    },

    email: {
        type : String,
        required : true,
        lowercase : true,
        trim : true,
    },

    fullname: {
        type : String,
        required : true,
        trim : true,
        index : true
    },

    avatar: {
        type : String,
        required : true
    },


    coverimage: {
        type : String,
        required : true
    },


    watchHistory : [
        {
            type : mongoose.Schema.Types.ObjectId,
            ref : "Video"

        }

    ],

    password : {
        type : String,
        required : [true , "Passwrod is required"],
    },

    refreshToken : {
        type : String
    }

}, {timestamps : true});



//middleware hook , pre-hook
//this is async beacuse it takes time.
userSchema.pre("save" , async function(next){
    if (this.isModified("passwrod")){
    this.password = bcrypt.hash(this.password , 10)
    //this.password , no of rounds.
    next()
    }else{
        return next()
    }
})

userSchema.methods.isPasswordCorrect = async (password)=>{
    return await bcrypt.compare(password , this.password);

}

userSchema.methods.generateAccessToken = ()=>{
    const token = jwt.sign(

        //payload
        {
          _id: this._id,
          username:this.username,
          email: this.email,
          fullname: this.fullname

        },
        // access token secret 
        process.env.ACCESS_TOKEN_SECRET,
        //access token expiry
        {
          expiresIn: process.env.ACCESS_TOKEN_EXPIRY
        }
      );

      return token
}


userSchema.methods.generateRefreshToken = ()=>{

    const ref_token = jwt.sign(
        { 
        _id: this._id,  
        },

        process.env.REFRESH_TOKEN_SECRET,

        {
            expiresIn: process.env.REFRESH_TOKEN_EXPIRY
        }

    );


}




export const User = mongoose.model("User" , userSchema)