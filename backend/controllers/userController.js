export const getMe = async (req, res) => {
    // req.user is already populated by authMiddleware
    res.status(200).json({ status: "success", data: req.user });
};


import { prisma } from "../config/db.js";

// @desc    Get user points balance and transaction history
// @route   GET /api/points
export const getPointsAndHistory = async (req, res) => {
    try {
        // 1. Fetch the user's transaction history from the database
        const history = await prisma.transaction.findMany({
            where: { userId: req.user.id },
            include: {
                reward: {
                    select: { title: true } // If it was a reward, show the name
                }
            },
            orderBy: {
                createdAt: 'desc' // Newest transactions first
            }
        });

        // 2. Return the current points (from req.user) and the history
        res.status(200).json({
            status: "success",
            data: {
                currentPoints: req.user.points,
                history: history
            }
        });
    } catch (error) {
        console.error("Points Fetch Error:", error);
        res.status(500).json({ error: "Could not retrieve points history" });
    }
};