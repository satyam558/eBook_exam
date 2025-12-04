import express from "express";
import { login, signUp } from "../controller/userController.js";

const app = express();

app.post('/signup',signUp);

app.post('/login',login)

export default app;