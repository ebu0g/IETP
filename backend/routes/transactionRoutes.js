import express from "express";

const router = express.Router()

router.get("/",(req,res)=>{res.json({message:"get reward transaction"})})

export default router
