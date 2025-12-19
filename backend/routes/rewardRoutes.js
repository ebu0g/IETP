import express  from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { getAllRewards, redeemReward } from "../controllers/rewardController.js";

const router = express.Router()
router.use(authMiddleware)
router.get("/",getAllRewards)
router.post("/redeem",redeemReward)


export default router
