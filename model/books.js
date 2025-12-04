import { model, Schema } from "mongoose";

const bookSchema = new Schema({
    user_id:{
        type:Schema.Types.ObjectId,
        ref:"User"
    },
    auther_name:{
        type:String
    },
    year:{
        type:Number
    },
    book_name:{
        type:String
    }
},{timestamps:true})

const Books = model("Books",bookSchema);
export default Books;