import express from "express";
import cors from "cors";
import usersRoutes from "./modules/users/users.route.js";
import authRoutes from "./modules/auth/auth.routes.js"
import { authenticateUser } from "./middleware/auth.middleware.js";
import { authorizeRoles } from "./middleware/authorize.middleware.js";

const app = express();

app.use(cors())
app.use(express.json())

app.use('/api/v1/auth', authRoutes)
app.use('/api/v1/users', usersRoutes)
app.use(
    "/admin",
    authenticateUser,
    authorizeRoles("User"),
    (req, res) =>{   return res.json({
        success: true,
        mesaage: "PORT is listening on 311100"
    })}
  );
app.get('/health', (req,res) =>{
    return res.json({
        success: true,
        mesaage: "PORT is listening on 3000"
    })
})

export default app;

