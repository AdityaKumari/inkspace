import { prisma } from "../../config/db.js";
import { generateJwtWebToken } from "../../utils/jwt.js";
import { hashPassword, verifyPassword } from "../../utils/password.js";

interface ISignUp {
    name: string,
    email: string,
    userName: string,
    password: string,
    role: string,
    age: string,
    bio: string,
}

interface ILogin {
    email: string,
    password: string
}


export const getSignUpUser = async (data: ISignUp) => {
  const { name, email, userName, password, age , bio} = data;

  // Normalize email and username
  const normalizedEmail = email.trim().toLowerCase();
  const normalizedUsername = userName.trim().toLowerCase();

  // Validate username length
  if (
    normalizedUsername.length < 3 ||
    normalizedUsername.length > 50
  ) {
    throw new Error("Username must be between 3 and 50 characters");
  }

  // Validate allowed username characters
  const usernameRegex = /^[a-z0-9_]+$/;

  if (!usernameRegex.test(normalizedUsername)) {
    throw new Error(
      "Username can only contain lowercase letters, numbers, and underscores"
    );
  }

  // Check if email already exists
  const existingUser = await prisma.user.findUnique({
    where: {
      email: normalizedEmail,
    },
  });

  if (existingUser) {
    throw new Error("Email is already registered");
  }

  // Check if username already exists
  const existingUsername = await prisma.user.findUnique({
    where: {
      username: normalizedUsername,
    },
  });

  if (existingUsername) {
    throw new Error("Username is already taken");
  }

  // Hash password
  const passwordHash = await hashPassword(password);

  // Create user
  const user = await prisma.user.create({
    data: {
      username: normalizedUsername,
      email: normalizedEmail,
      password: passwordHash,
      name,
      role: "USER",
      age,
      bio
    },
    select: {
      id: true,
      username: true,
      email: true,
      role: true,
      createdAt: true,
      name: true,
    },
  });

  return {
    id: user.id,
    username: user.username,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
    name: user.name,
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