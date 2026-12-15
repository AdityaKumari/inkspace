
import { prisma } from "../../config/db.js";

export const getAllUsers = async (page: number, limit: number) => {
const skip = (page-1) * limit
  const [ users, totalUsers] = await Promise.all([
prisma.user.findMany({
  skip,
  take: limit,
  select :{
    id : true, 
    email: true,
    role: true,
    createdAt: true
  }
}),
prisma.user.count()
  ])
  return {
    users, totalUsers, page,
    limit,
    toalPages: Math.ceil(totalUsers/limit)
  };
};
