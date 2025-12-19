import express from "express";
import { getMe, getPointsAndHistory } from "../controllers/userController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();
router.get("/users/me",authMiddleware, getMe);

router.get("/points",authMiddleware, getPointsAndHistory);

export default router;
