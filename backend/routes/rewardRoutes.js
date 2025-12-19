import express  from "express";

const router = express.Router()

router.get("/rewards",(req,res)=>{res.status(200).json({message:"get rewards"})})
router.post("/rewards/redeem",(req,res)=>{res.status(200).json({message:"Redeem points for rewards"})})


export default router
