import { NextFunction, Request, Response } from "express"

export const authorizeRoles = (...allowedRoles: String[] ) =>{

    return (req:Request, res: Response, next: NextFunction) =>{
        if (!req.user){
            return res.status(401).json({
                message: "Authentication required"
              });
        }
        if (!allowedRoles.includes(req.user.role )) {
            return res.status(403).json({
              message: "You don't have permission to access this resource"
            });
          }
        next();
    }
}