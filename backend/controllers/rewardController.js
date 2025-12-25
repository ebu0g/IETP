import { prisma } from "../config/db.js";

// @desc    List all available rewards
// @route   GET /api/rewards
export const getAllRewards = async (req, res) => {
  try {
    const rewards = await prisma.reward.findMany({
      where: { stock: { gt: 0 } }, // Only show items in stock
    });
    res.status(200).json({ status: "success", data: rewards });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch rewards" });
  }
};

// @desc    Redeem points for a reward
// @route   POST /api/rewards/redeem
export const redeemReward = async (req, res) => {
  const { rewardId } = req.body;

  try {
    // 1. Find the reward
    const reward = await prisma.reward.findUnique({ where: { id: rewardId } });

    if (!reward) return res.status(404).json({ error: "Reward not found" });
    if (reward.stock <= 0) return res.status(400).json({ error: "Out of stock" });

    // 2. Check user's current points (req.user is from authMiddleware)
    if (req.user.points < reward.pointCost) {
      return res.status(400).json({ error: "Insufficient points" });
    }

    // 3. ATOMIC TRANSACTION: Everything must succeed or everything fails
    await prisma.$transaction(async (tx) => {
      // A. Deduct points from user
      await tx.user.update({
        where: { id: req.user.id },
        data: { points: { decrement: reward.pointCost } },
      });

      // B. Reduce stock of reward
      await tx.reward.update({
        where: { id: rewardId },
        data: { stock: { decrement: 1 } },
      });

      // C. Create the transaction record
      await tx.transaction.create({
        data: {
          userId: req.user.id,
          rewardId: reward.id,
          type: "REDEMPTION",
          amount: -reward.pointCost, // Negative because points are spent
          description: `Redeemed: ${reward.title}`,
        },
      });
    });

    res.status(200).json({ status: "success", message: "Reward redeemed successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Redemption failed. Try again later." });
  }
};