import express from "express";
import dotenv from "dotenv";
import dbConfig from "./config/db.js";
import userRoutes from './routes/userRoutes.js';
import bookRoutes from './routes/bookRoutes.js';

dotenv.config();

const PORT = process.env.PORT || 4000;
const app = express()

app.use(express.json());
app.use(express.urlencoded());

dbConfig();

app.use('/auth',userRoutes);
app.use('/books',bookRoutes);


app.get('/',(req,res)=>{
    res.send("server is running")
})

app.listen(PORT,()=>console.log(`listen port number http://localhost:${PORT}`))