
import type { Request, Response } from "express";
import { getAllUsers } from "./users.service.js";

export const getUsers = async (req: Request, res: Response) => {
  try {
    const page = Math.max(1 , Number(req.query.page))
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 10));
    const result = await getAllUsers(page, limit);

    return res.status(200).json({
      success: true,
      data: result.users,
      pagination :{
        totalUsers: result.totalUsers,
        currentPage: result.page,
        limit: result.limit,
        totalPages: result.toalPages,
      }
    });
  } catch (error) {
    console.error("Error fetching users:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
