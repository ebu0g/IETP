import { prisma } from "../config/db.js";

// @desc    Get all user transactions (Deposits & Redemptions)
// @route   GET /api/transactions
export const getMyTransactions = async (req, res) => {
  try {
    // req.user.id is provided by your authMiddleware
    const transactions = await prisma.transaction.findMany({
      where: {
        userId: req.user.id,
      },
      include: {
        // This brings in Reward details (title, pointCost) if the transaction was a redemption
        reward: {
          select: {
            title: true,
            pointCost: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc", // Most recent activity first
      },
    });

    res.status(200).json({
      status: "success",
      results: transactions.length,
      data: {
        transactions,
      },
    });
  } catch (error) {
    console.error("Transaction Fetch Error:", error);
    res.status(500).json({ error: "Internal server error fetching transactions" });
  }
};