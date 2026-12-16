
import { Router } from "express";
import { allUser, myProfile, updatePassword, updateProfile, userProfile } from "./users.controller.js";
import { authenticateUser } from "../../middleware/auth.middleware.js";

const router = Router();
router.get("/me", authenticateUser, myProfile);
router.get("/:username", userProfile);
router.get("/",authenticateUser, allUser);
router.patch("/updateProfile", authenticateUser,updateProfile);
router.patch("/updatePassword", authenticateUser, updatePassword);

export default router;
