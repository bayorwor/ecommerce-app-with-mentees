import mongoose from "mongoose";

const userSchema= mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    phone:String,
    profile:String,
    password:String
})

export const User= mongoose.model("User", userSchema)