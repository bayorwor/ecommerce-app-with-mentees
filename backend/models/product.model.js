import mongoose from "mongoose";

const productSchema= mongoose.Schema({
    name:{
        type:String,
        required:true,
        unique:true
    },
    price:{
        type:Number,
        required:true
    },
    owner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    }
},{
    timestamp:true
})

export const Product = mongoose.model("Product",productSchema)