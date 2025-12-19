import express from "express"

const router = express.Router()

router.post("/signup",(req,res)=>{res.status(200).json({message:"signup"})})
router.post("/login",(req,res)=>{res.status(200).json({message:"login"})})
router.post("/logout",(req,res)=>{res.status(200).json({message:"logout"})})

export default router
