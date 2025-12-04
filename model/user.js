import { model, Schema } from "mongoose";

const userSchema = new Schema({
    name:{
        type:String,
        trim:true,
    },
    e_mail:{
        type:String
    },
    password:{
        type:String
    },
    last_login:{
        type : Date
    }
},{timestamps:true})

const User = model("User",userSchema);

export default User;