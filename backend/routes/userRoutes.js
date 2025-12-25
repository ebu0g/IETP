import express from "express";
import { getMe, getPointsAndHistory, changePassword, updateProfile } from "../controllers/userController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();
router.get("/users/me",authMiddleware, getMe);

router.get("/points",authMiddleware, getPointsAndHistory);

router.put("/users/change-password", authMiddleware, changePassword);

router.put("/users/me", authMiddleware, updateProfile);

export default router;
