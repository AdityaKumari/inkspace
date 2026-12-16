
import type { Request, Response } from "express";
import { getAllUser, getMyProfile, getUpdatePassword, getUpdateProfile, getUserProfile } from "./users.service.js";


export const myProfile = async (req: Request, res: Response) =>{
  const userId = req.user?.userid;
    if(!userId){
    return res.status(400).json({
      status: false,
      message:"User Id is required"
    })
  }
try{
const result = await getMyProfile(userId)
if(!result){
      return res.status(404).json({
      status: false,
      message:"No record found for this uderId"
    })
}
return res.status(200).json({
  status: true,
  message:"User fetched successfully",
  user: result
})
}
catch(error){
  return res.status(500).json({
    status: false,
    message:"Internal Server Error"
  })
}

}

export const userProfile = async (req: Request, res:Response) =>{
  const userId = req.body.query;
  if(!userId){
    return res.status(400).json({
      status: false,
      message:"User Id is required"
    })
  }
try{
const result = await getUserProfile(userId)
return res.status(200).json({
  status: true,
  message:"User fetched successfully",
  user: result
})
}
catch(error){
  return res.status(500).json({
    status: false,
    message:"Internal Server Error"
  })
}
}



export const updateProfile = async (req: Request, res: Response) => {
  const userId = req.user?.userid;

  const { name, userName, age, bio } = req.body;

  if (!userId) {
    return res.status(401).json({
      status: false,
      message: "Authentication required",
    });
  }

  if (
    name === undefined &&
    userName === undefined &&
    age === undefined &&
    bio === undefined
  ) {
    return res.status(400).json({
      status: false,
      message: "At least one field is required to update",
    });
  }

  try {
    const result = await getUpdateProfile(userId, {
      name,
      userName,
      age,
      bio,
    });

    return res.status(200).json({
      status: true,
      message: "Profile updated successfully",
      user: result,
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Something went wrong";

    if (errorMessage === "Username is already taken") {
      return res.status(409).json({
        status: false,
        message: errorMessage,
      });
    }

    if (errorMessage.includes("Username")) {
      return res.status(400).json({
        status: false,
        message: errorMessage,
      });
    }

    return res.status(500).json({
      status: false,
      message: errorMessage,
    });
  }
};


export const updatePassword =  async (req : Request, res: Response) =>{
  const userId = req.user?.userid
    if (!userId) {
    return res.status(401).json({
      status: false,
      message: "Authentication required",
    });
  }
  const {current, latest}= req.body;
  if (typeof current !== "string" || typeof latest !== "string"){
return res.status(404).json({
  status:false,
  message:"Current and new Passwoed is required"
})
  }
if(current === latest)
  return res.status(400).json({
status:false,
message:"New Password shouldnt be same as current password"})
  try{
const result = await getUpdatePassword(userId, {current,latest})
return res.status(200).json({
  status: true,
  message:"Password Updated Successfully",
  userName: result.userName
})
  }
  catch(error){
        const errorMessage =
      error instanceof Error ? error.message : "Something went wrong";

    if (errorMessage === "User does not exists" || errorMessage === "Current Password is incorrect") {
      return res.status(404).json({
        status: false,
        message: errorMessage,
      });
    }

    return res.status(500).json({
      status: false,
      message: errorMessage,
    });
  }
}



export const allUser = async (req: Request, res: Response) => {
  const userId = req.user?.userid;

  if (!userId) {
    return res.status(401).json({
      status: false,
      message: "Authentication required",
    });
  }

  const page = req.query.page === undefined
    ? 1
    : Number(req.query.page);

  const limit = req.query.limit === undefined
    ? 10
    : Number(req.query.limit);
  const search = req.query.search?.toString() || ''
  if (
    !Number.isInteger(page) ||
    !Number.isInteger(limit) ||
    page <= 0 ||
    limit <= 0
  ) {
    return res.status(400).json({
      status: false,
      message: "Page and limit must be positive integers",
    });
  }

  if (limit > 100) {
    return res.status(400).json({
      status: false,
      message: "Limit cannot exceed 100",
    });
  }

  try {
    const result = await getAllUser(userId, page, limit, search);

    return res.status(200).json({
      status: true,
      message: "Users fetched successfully",
      ...result,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      status: false,
      message: "Internal Server Error",
    });
  }
};
