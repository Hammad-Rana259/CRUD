import mongoose from "mongoose";

const UserSchema= new mongoose.Schema({
    firstName:{
        type:String,
    },
    lastName:{
        type:String,
    },
    age:{
        type:String,
    }
})

const Usermodel=mongoose.model("user",UserSchema)
export default Usermodel;