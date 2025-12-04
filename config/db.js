import mongoose from "mongoose"

const dbConfig =async ()=>{
    await mongoose.connect(process.env.MONGO_URL)
    .then(()=>console.log("db connected successfully👍"))
    .catch((err)=>console.log(err))
}

export default dbConfig