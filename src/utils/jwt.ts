import jwt from "jsonwebtoken";
import "dotenv/config";

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET){
    throw new Error ("Jwt secret key is missing from enviornment variable")
}

export const generateJwtWebToken = (userid: number, role: string) =>{
    return jwt.sign ({
userid,
role
    },
JWT_SECRET,{
    expiresIn: '1d'
}
    );
};

export const verifyJwtWebToken = (token: string) => {
    return jwt.verify(token, JWT_SECRET);
};