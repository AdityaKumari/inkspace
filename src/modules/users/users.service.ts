
import { prisma } from "../../config/db.js";
import { hashPassword, verifyPassword } from "../../utils/password.js";

export const getUserProfile = async (userId: number) => {
  return prisma.user.findUnique({
    where: {
      id: userId,
    },
    select: {
      id: true,
      name: true,
      username: true,
      email: true,
      age: true,
      bio: true,
      profileImage: true,
      createdAt: true,
    },
  });
};

export const getMyProfile = async (userId: number) => {
  return prisma.user.findUnique({
    where: {
      id: userId,
    },
    select: {
      id: true,
      name: true,
      username: true,
      email: true,
      age: true,
      bio: true,
      profileImage: true,
      createdAt: true,
    },
  });
};


interface IUpdateProfile {
  userName?: string;
  name?: string;
  age?: string;
  bio?: string;
}

interface IUpdateEmail{
  current: string;
  latest: string;
}

export const getUpdateProfile = async (
  userId: number,
  data: IUpdateProfile
) => {
  const { userName, age, name, bio } = data;

  const updateData: {
    username?: string;
    name?: string;
    age?: string;
    bio?: string;
  } = {};

  // Username validation
  if (userName !== undefined) {
    const normalizedUsername = userName.trim().toLowerCase();

    if (
      normalizedUsername.length < 3 ||
      normalizedUsername.length > 50
    ) {
      throw new Error("Username must be between 3 and 50 characters");
    }

    const usernameRegex = /^[a-z0-9_]+$/;

    if (!usernameRegex.test(normalizedUsername)) {
      throw new Error(
        "Username can only contain lowercase letters, numbers, and underscores"
      );
    }

    const existingUsername = await prisma.user.findUnique({
      where: {
        username: normalizedUsername,
      },
      select: {
        id: true,
      },
    });

    if (existingUsername && existingUsername.id !== userId) {
      throw new Error("Username is already taken");
    }

    updateData.username = normalizedUsername;
  }

  if (name !== undefined) updateData.name = name;
  if (age !== undefined) updateData.age = age;
  if (bio !== undefined) updateData.bio = bio;

  const user = await prisma.user.update({
    where: {
      id: userId,
    },
    data: updateData,
    select: {
      id: true,
      username: true,
      name: true,
      age: true,
      bio: true,
      profileImage: true,
    },
  });

  return user;
};


export const getUpdatePassword = async (userId: number, data: IUpdateEmail) =>{
  const {current, latest} = data;
  const user = await prisma.user.findUnique({
    where:{
      id: userId
    },
    select:{
      password: true
    }
  })
  if (!user)
    throw new Error ("User does not exists")
  const isPasswordCorrect = await verifyPassword(current, user.password)
  if (!isPasswordCorrect)
    throw new Error("Current Password is incorrect")
  const newHash = await hashPassword(latest)
const updatedUser = await prisma.user.update({
  data:{
    password: newHash
  },
  where:{
    id:userId
  },
  select:{
    username: true
  }
})
return {
  userName: updatedUser.username
}
}


export const getAllUser = async (userId: number, page: number, limit: number, search: string) =>{
  const count = await prisma.user.count({
      where: {
  id: {
    not: userId
  }
  }
})
const users = await prisma.user.findMany({
  skip: (page - 1) * limit,
  take: limit,
where: {
  id: {
    not: userId
  },
  OR: [
    {
      name: {
        contains: search,
        mode: "insensitive"
      }
    },
    {
      username: {
        contains: search,
        mode: "insensitive"
      }
    }
  ]
},
  select: {
  id: true,
  username: true,
  name: true,
  bio: true,
  profileImage: true
}
});  
return {
  users:users,
  pagination:{
    currentPage:page,
    limit: limit,
    totalNumber: count,
    totalPage: Math.ceil(count/limit)
  }
}
}