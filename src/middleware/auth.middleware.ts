import { Request, Response, NextFunction } from "express";
import { verifyJwtWebToken } from "../utils/jwt.js";

export const authenticateUser = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            success: false,
            message: "Authorization header missing"
        });
    }

    const [scheme, token] = authHeader.split(" ");

    if (scheme !== "Bearer" || !token) {
        return res.status(401).json({
            success: false,
            message: "Invalid authorization format"
        });
    }

    try {
        const decoded = verifyJwtWebToken(token);

        if (typeof decoded === "string" || !("userid" in decoded) || !("role" in decoded)) {
            return res.status(401).json({
                success: false,
                message: "Invalid token payload"
            });
        }

        // We'll attach the authenticated user to req in the next step.
        req.user = {
            userid: decoded.userid,
            role: decoded.role
        };
        
        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        });
    }
};