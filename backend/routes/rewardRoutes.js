import express  from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router()

router.get("/",authMiddleware,(req,res)=>{res.status(200).json({message:"get rewards"})})
router.post("/redeem",(req,res)=>{res.status(200).json({message:"Redeem points for rewards"})})


export default router
