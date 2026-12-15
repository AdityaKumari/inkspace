
import { Router } from "express";
import { getUsers } from "./users.controller.js";

const router = Router();

router.get("/", getUsers);
router.get("/me", getMe);
router.patch("/me",updateProfile);
router.get("/users", updateProfileImage)

export default router;
