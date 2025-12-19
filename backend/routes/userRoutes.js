import express from "express";

const router = express.Router();
router.get("/users/me", (req, res) => {
	res.status(200).json({ message: "get current user info" });
});
router.get("/points", (req, res) => {
	res.status(200).json({ message: "get user points" });
});

export default router;
