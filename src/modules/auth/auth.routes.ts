import { Router } from "express";
import { logIn, signUp } from "./auth.controller.js";

const app = Router();

app.post ('/signUp', signUp)
app.post ('/login', logIn)

export default app