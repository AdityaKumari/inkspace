import { Request, Response } from "express";
import { getLogInUser, getSignUpUser } from "./auth.service.js";

export const signUp = async (req: Request, res: Response) =>{

    const {name, email, userName, password, age, bio} = req.body;
    if (!name || !email || !userName || !password){
        return res.status(400).json({
            success: false,
            message: "Name, email, username, password are required field",
          });
    }
    if (req.body.role !== undefined) {
        return res.status(400).json({
          success: false,
          message: "Role cannot be specified during signup",
        });
      }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        return res.status(400).json({
          message: "Please provide a valid email address"
        });
      }
try{
    const user = await getSignUpUser({
        name: name.trim(),
        email,
        password,
        userName,
        role: 'User',
        age,
        bio
    })
    return res.status(201).json({
        status: true,
        message:'User Created successfully',
        user: user
    })
}
catch (error: unknown) {
    console.error("Signup error:", error);

    if (
        error instanceof Error &&
        error.message === "Email is already registered"
    ) {
        return res.status(409).json({
            success: false,
            message: error.message,
        });
    }

    return res.status(500).json({
        success: false,
        message: "Internal Server Error",
    });
}
}

export const logIn = async (req:Request, res: Response) =>{
    const {email, password} = req.body;
    if (typeof email !== "string" || typeof password !== "string"){
        return res.status(400).json({
            message:"Email and Password is required field"
        })
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        return res.status(400).json({
          message: "Please provide a valid email address"
        });
      }
    try{
        const user = await getLogInUser({
            email, 
            password
        })
        return res.status(200).json({
            success: true,
            message: "Login successful",
            accessToken: user.accessToken,
            user: user.user,
        })
    }

    catch(error){
    return res.status(500).json({
        success: false,
        message: "Internal Server Error",
    });
    }
}