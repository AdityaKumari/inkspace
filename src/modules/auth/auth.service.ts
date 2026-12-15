import { prisma } from "../../config/db.js";
import { generateJwtWebToken } from "../../utils/jwt.js";
import { hashPassword, verifyPassword } from "../../utils/password.js";

interface ISignUp {
    name: string,
    email: string,
    userName: string,
    password: string,
    role: string
}

interface ILogin {
    email: string,
    password: string
}

export const getSignUpUser = async (
data : ISignUp
  ) => {
    const {name, email, userName, password, role } = data
    const normalizedEmail = email.trim().toLowerCase();
  
    const existingUser = await prisma.user.findUnique({
      where: {
        email: normalizedEmail
      }
    });
  
    if (existingUser) {
      throw new Error("Email is already registered");
    }

    const passwordHash = await hashPassword(password);
    const user = await prisma.user.create({
        data: {
          username : userName,
          email: normalizedEmail,
          password: passwordHash,
          name,
          role: role || "User"
        },
        select: {
          id: true,
          username: true,
          email: true,
          role: true,
          createdAt: true,
          name: true
        },
      });
      return {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
      };
  };

export const getLogInUser = async (data: ILogin) =>{
const { email, password} = data
const normalizedEmail = email.trim().toLowerCase();
const user = await prisma.user.findUnique({
    where: {
      email: normalizedEmail
    }
  });

  if (!user) {
    throw new Error("This User Does not exists");
  }
const isPasswordCorrect =  await verifyPassword(  password , user.password)
if( !isPasswordCorrect){
    throw new Error ("Email or password is incorrect")
}
const accessToken = generateJwtWebToken(
    user.id,
    user.role
  );
  
  return {
    accessToken,
    user:{
        name: user.name,
        email: user.email,
    }
  }
}