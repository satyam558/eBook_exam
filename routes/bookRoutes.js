import express from "express";
import  {addBook, deleteBook, readBook, updateBook } from "../controller/bookController.js";

const app = express();

app.post('/add',addBook);

app.get('/view',readBook);

app.delete('/trash',deleteBook);

app.put('/update',updateBook)

export default app;